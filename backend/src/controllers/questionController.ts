import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { Question, User } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";

const questionView = (q: Question) => ({
  id:q.id, question:q.question, answer:q.answer, status:q.status, createdAt:q.createdAt, answeredAt:q.answeredAt,
  assignedAstrologerId:q.assignedAstrologerId ?? null,
  assignedAstrologerName:q.assignedAstrologer?.name ?? null,
  isTyping: q.status === "claimed" && !!q.lastTypingAt && Date.now() - new Date(q.lastTypingAt).getTime() < 12000,
});

export const createQuestion = ah(async (req: Request, res: Response) => {
  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (question.length < 10 || question.length > 2000) return res.status(400).json({ message: "Please enter a question between 10 and 2,000 characters" });
  const repo = db.getRepository(Question);
  const saved = await repo.save(repo.create({ userId:req.user!.id, question, status:"pending", assignedAstrologerId:null, answer:null, claimedAt:null, lastTypingAt:null, answeredAt:null }));
  res.status(201).json(questionView(saved));
});

export const myQuestions = ah(async (req: Request, res: Response) => {
  const rows = await db.getRepository(Question).find({ where:{userId:req.user!.id}, relations:{assignedAstrologer:true}, order:{createdAt:"DESC"} });
  res.json(rows.map(questionView));
});

export const incomingQuestions = ah(async (req: Request, res: Response) => {
  const repo = db.getRepository(Question);
  // Claims expire after five minutes without a heartbeat, allowing another astrologer to take over.
  await repo.createQueryBuilder().update(Question).set({ status:"pending", assignedAstrologerId:null, claimedAt:null, lastTypingAt:null })
    .where("status = :status AND claimedAt < DATE_SUB(NOW(), INTERVAL 5 MINUTE)", { status:"claimed" }).execute();
  const rows = await repo.find({ where:[{status:"pending"},{status:"claimed"}], relations:{user:true,assignedAstrologer:true}, order:{createdAt:"ASC"} });
  res.json(rows.map(q=>({ ...questionView(q), customerName:q.user?.name ?? "Customer", claimedByMe:q.assignedAstrologerId===req.user!.id })));
});

export const claimQuestion = ah(async (req: Request, res: Response) => {
  const id = Number(req.params.id); if (!Number.isInteger(id) || id < 1) return res.status(400).json({message:"Invalid question"});
  // Single conditional UPDATE is atomic: only one astrologer can move a pending/expired question to claimed.
  const result = await db.getRepository(Question).createQueryBuilder().update(Question)
    .set({ status:"claimed", assignedAstrologerId:req.user!.id, claimedAt:()=>"NOW()", lastTypingAt:()=>"NOW()" })
    .where("id = :id AND (status = 'pending' OR (status = 'claimed' AND (assignedAstrologerId = :aid OR claimedAt < DATE_SUB(NOW(), INTERVAL 5 MINUTE))))", {id,aid:req.user!.id}).execute();
  if (!result.affected) return res.status(409).json({message:"Another astrologer is already answering this question, or it has been answered."});
  const q = await db.getRepository(Question).findOne({where:{id},relations:{user:true,assignedAstrologer:true}});
  res.json(q ? { ...questionView(q), customerName:q.user?.name ?? "Customer" } : null);
});

export const typingQuestion = ah(async (req: Request, res: Response) => {
  const id=Number(req.params.id); const result=await db.getRepository(Question).createQueryBuilder().update(Question)
    .set({lastTypingAt:()=>"NOW()",claimedAt:()=>"NOW()"}).where("id = :id AND status = 'claimed' AND assignedAstrologerId = :aid",{id,aid:req.user!.id}).execute();
  if(!result.affected)return res.status(409).json({message:"You no longer hold this question. Please refresh the list."});
  res.json({ok:true});
});

export const answerQuestion = ah(async (req: Request, res: Response) => {
  const id=Number(req.params.id); const answer=typeof req.body?.answer==="string"?req.body.answer.trim():"";
  if(answer.length<2||answer.length>5000)return res.status(400).json({message:"Please enter an answer between 2 and 5,000 characters"});
  const result=await db.getRepository(Question).createQueryBuilder().update(Question)
    .set({answer,status:"answered",answeredAt:()=>"NOW()"}).where("id = :id AND status = 'claimed' AND assignedAstrologerId = :aid",{id,aid:req.user!.id}).execute();
  if(!result.affected)return res.status(409).json({message:"This question is no longer assigned to you."});
  const q=await db.getRepository(Question).findOne({where:{id},relations:{assignedAstrologer:true}});res.json(q?questionView(q):{ok:true});
});
