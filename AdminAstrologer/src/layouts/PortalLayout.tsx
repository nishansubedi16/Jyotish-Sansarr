import {NavLink,Outlet,useNavigate} from "react-router-dom";
import {UserRound,LogOut,ShieldCheck,ExternalLink,LayoutDashboard,CalendarDays,Users,UserCog,MessageCircle,UserCircle} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import {useAuth} from "../auth/AuthContext";
export default function PortalLayout({role}:{role:"admin"|"astrologer"}){
 const {user,logout}=useAuth();const navigate=useNavigate();const admin=role==="admin";
 const links=admin?[
  {to:"/admin",label:"Overview",icon:LayoutDashboard,end:true},
  {to:"/admin/appointments",label:"Appointments",icon:CalendarDays},
  {to:"/admin/users",label:"Users",icon:Users},
  {to:"/admin/astrologers",label:"Astrologer management",icon:UserCog},
  {to:"/admin/profile",label:"My profile",icon:UserCircle}
 ]:[
  {to:"/astrologer",label:"Overview & analytics",icon:LayoutDashboard,end:true},
  {to:"/astrologer/appointments",label:"Appointments",icon:CalendarDays},
  {to:"/astrologer/clients",label:"My clients",icon:Users},
  {to:"/astrologer/questions",label:"Incoming questions",icon:MessageCircle},
  {to:"/astrologer/profile",label:"My profile & availability",icon:UserCircle}
 ];
 return <div className="portal"><aside className="sidebar"><div className="brand"><BrandLogo size={40}/><span><b>Jyotish Sansar</b><small>{admin?"ADMIN CONSOLE":"ASTROLOGER PORTAL"}</small></span></div><div className="side-label">WORKSPACE</div><nav>{links.map(l=><NavLink key={l.to} to={l.to} end={"end" in l?l.end:false}><l.icon size={18}/>{l.label}</NavLink>)}</nav><div className="sidebar-bottom"><a className="sidebar-public-link" href="http://localhost:5173" target="_blank" rel="noreferrer"><ExternalLink size={16}/> Visit Public Site</a><div className="security-note"><ShieldCheck size={18}/><span><b>Secure workspace</b><small>Role-protected access</small></span></div><button className="logout" onClick={()=>{logout();navigate("/login");}}><LogOut size={17}/> Sign out</button></div></aside><main className="main"><header className="topbar"><div><span className="eyebrow">{admin?"ADMINISTRATION":"YOUR PRACTICE"}</span><h1>{admin?"Admin dashboard":"Astrologer workspace"}</h1></div><div className="topbar-actions"><a className="visit-public-link" href="http://localhost:5173" target="_blank" rel="noreferrer"><ExternalLink size={15}/> Visit Public Site</a><div className="profile"><div className="avatar">{user?.profilePhoto?<img src={user.profilePhoto} alt="" style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}}/>:user?.name?.charAt(0).toUpperCase()}</div><span><b>{user?.name}</b><small>{admin?"Administrator":"Approved astrologer"}</small></span></div></div></header><section className="content"><Outlet/></section></main></div>;
}
