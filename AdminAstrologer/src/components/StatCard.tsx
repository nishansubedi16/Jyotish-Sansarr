import type {LucideIcon} from "lucide-react";
export default function StatCard({label,value,detail,icon:Icon}:{label:string;value:string|number;detail:string;icon:LucideIcon}){return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={19}/></span></div><strong>{value}</strong><small>{detail}</small></article>;}
