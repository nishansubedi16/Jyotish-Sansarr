import { api } from "./client";
import type { Appointment, AuthUser, DashboardSummary } from "../types";
export const authApi={ profile:()=>api<any>("GET","/admin/profile"), updateProfile:(data:Record<string,unknown>)=>api<any>("PATCH","/admin/profile",data), login:(email:string,password:string)=>api<{token:string;user:AuthUser}>("POST","/auth/login",{email,password}), me:()=>api<{user:AuthUser}>("GET","/auth/me") };
export const adminApi={
 overview:()=>api<DashboardSummary>("GET","/admin/overview"),
 users:()=>api<AuthUser[]>("GET","/admin/users"),
 astrologers:()=>api<AuthUser[]>("GET","/admin/astrologers"),
 createAstrologer:(data:Record<string,unknown>)=>api<AuthUser>("POST","/admin/astrologers",data),
 application:(id:number)=>api<AuthUser & Record<string,unknown>>("GET",`/admin/astrologers/${id}`),
 reviewAstrologer:(id:number,status:"approved"|"rejected"|"pending",rejectionReason="")=>api<AuthUser>("PATCH",`/admin/astrologers/${id}/approval`,{status,rejectionReason}),
 appointments:()=>api<Appointment[]>("GET","/admin/appointments"),
 updateAppointment:(id:string,data:{status?:string;astrologerId?:number|null})=>api<Appointment>("PATCH",`/admin/appointments/${id}`,data)
};
export const astrologerApi={
 profile:()=>api<any>("GET","/astrologer/profile"),
 updateProfile:(data:Record<string,unknown>)=>api<any>("PATCH","/astrologer/profile",data),
 overview:()=>api<{appointments:number;pending:number;confirmed:number;clients:number}>("GET","/astrologer/overview"),
 appointments:()=>api<Appointment[]>("GET","/astrologer/appointments"),
 clients:()=>api<{id:number;name:string;email:string;appointments:number;lastConsultation:string}[]>("GET","/astrologer/clients"),
 updateAppointment:(id:string,status:string)=>api<Appointment>("PATCH",`/astrologer/appointments/${id}`,{status}),
 incomingQuestions:()=>api<any[]>("GET","/questions/incoming"),
 claimQuestion:(id:number)=>api<any>("POST",`/questions/${id}/claim`,{}),
 typingQuestion:(id:number)=>api<any>("POST",`/questions/${id}/typing`,{}),
 answerQuestion:(id:number,answer:string)=>api<any>("POST",`/questions/${id}/answer`,{answer})
};
