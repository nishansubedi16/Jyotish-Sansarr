import { In } from "typeorm";
import { db } from "../config/db.js";
import { Appointment, User } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";
import { serializeAppointment } from "../utils/serialize.js";
export const SLOTS=["10:00","11:00","12:00","14:00","15:00","16:00"];
const DATE=/^\d{4}-\d{2}-\d{2}$/;
export const slots=ah(async(req,res)=>{
 const date=typeof req.query.date==="string"?req.query.date:""; const astrologerId=Number(req.query.astrologerId);
 if(!DATE.test(date)||!Number.isInteger(astrologerId)||astrologerId<1)return res.status(400).json({message:"A valid date and astrologer are required"});
 const taken=await db.getRepository(Appointment).find({where:{date,astrologerId,status:In(["pending","confirmed","completed"])},select:{slot:true}});
 res.json(taken.map(a=>a.slot));
});
export const create=ah(async(req,res)=>{
 const {type,date,slot,note}=req.body??{}; const astrologerId=Number(req.body?.astrologerId);
 if(!["text","video"].includes(type)||!DATE.test(date||"")||!SLOTS.includes(slot)||!Number.isInteger(astrologerId)||astrologerId<1)return res.status(400).json({message:"Choose an astrologer, consultation type, date and valid time slot"});
 if(date<new Date().toISOString().slice(0,10))return res.status(400).json({message:"Please choose a future date"});
 try{
  const appt=await db.transaction(async manager=>{
   const users=manager.getRepository(User);
   const astro=await users.findOne({where:{id:astrologerId,role:"astrologer",astrologerStatus:"approved",isVerified:true},lock:{mode:"pessimistic_write"}});
   if(!astro)throw Object.assign(new Error("This astrologer is not available for booking"),{status:400});
   const appointments=manager.getRepository(Appointment);
   const existing=await appointments.findOne({where:{astrologerId,date,slot,status:In(["pending","confirmed","completed"])}});
   if(existing)throw Object.assign(new Error("This astrologer's selected slot has already been booked"),{status:409});
   return appointments.save(appointments.create({userId:req.user!.id,astrologerId,type,date,slot,note:typeof note==="string"?note:"",status:"pending"}));
  });
  const full=await db.getRepository(Appointment).findOne({where:{id:appt.id},relations:{astrologer:true,user:true}});
  return res.status(201).json(serializeAppointment(full||appt));
 }catch(e){if((e as {status?:number}).status===409)return res.status(409).json({message:(e as Error).message});throw e;}
});
export const mine=ah(async(req,res)=>{
 const list=await db.getRepository(Appointment).find({where:{userId:req.user!.id},relations:{astrologer:true},order:{date:"ASC",slot:"ASC"}});
 res.json(list.map(a=>({...serializeAppointment(a),astrologerId:a.astrologerId,astrologerName:a.astrologer?.name||null})));
});
