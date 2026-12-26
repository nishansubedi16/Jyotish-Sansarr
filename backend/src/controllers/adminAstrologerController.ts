import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { User } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";
const view = (u: User, includePrivate = false) => ({
  id:u.id,name:u.name,email:u.email,role:u.role,astrologerStatus:u.astrologerStatus,isVerified:u.isVerified,createdAt:u.createdAt,
  mobileNumber:u.mobileNumber,profilePhoto:u.profilePhoto,yearsExperience:u.yearsExperience,expertise:u.expertise,languages:u.languages,
  biography:u.biography,consultationFee:u.consultationFee,availability:u.availability,references:u.references,
  rejectionReason:u.rejectionReason,
  ...(includePrivate ? {governmentIdDocument:u.governmentIdDocument,qualificationDocument:u.qualificationDocument,experienceDocument:u.experienceDocument} : {})
});
export const listAstrologerApplications = ah(async (_req, res) => {
  const rows = await db.getRepository(User).find({ where: { role: "astrologer" }, order: { createdAt: "DESC" } });
  res.json(rows.map(u=>view(u)));
});
export const reviewAstrologerApplication = ah(async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const status = req.body?.status;
  const rejectionReason = typeof req.body?.rejectionReason === "string" ? req.body.rejectionReason.trim() : "";
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Invalid application id" });
  if (status !== "approved" && status !== "rejected" && status !== "pending") return res.status(400).json({ message: "Status must be approved, rejected or pending" });
  const repo = db.getRepository(User);
  const user = await repo.findOneBy({ id, role: "astrologer" });
  if (!user) return res.status(404).json({ message: "Astrologer application not found" });
  user.astrologerStatus = status;
  user.isVerified = status === "approved";
  user.rejectionReason = status === "rejected" ? (rejectionReason || null) : null;
  await repo.save(user);
  res.json(view(user, true));
});

export const getAstrologerApplication = ah(async (req, res) => {
  const id=Number(req.params.id);
  const user=await db.getRepository(User).findOneBy({id,role:"astrologer"});
  if(!user)return res.status(404).json({message:"Astrologer application not found"});
  res.json(view(user,true));
});
export const publicAstrologers = ah(async (_req,res) => {
  const rows=await db.getRepository(User).find({where:{role:"astrologer",astrologerStatus:"approved",isVerified:true},order:{createdAt:"DESC"}});
  res.json(rows.map(u=>({id:u.id,name:u.name,mobileNumber:u.mobileNumber,profilePhoto:u.profilePhoto,yearsExperience:u.yearsExperience,expertise:u.expertise,languages:u.languages,biography:u.biography,consultationFee:u.consultationFee,availability:u.availability,astrologerStatus:u.astrologerStatus})));
});
