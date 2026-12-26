import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from "react";
import {authApi} from "../api/services"; import {getToken,saveToken} from "../api/client"; import type {AuthUser} from "../types";
type AuthValue={user:AuthUser|null;ready:boolean;updateUser:(patch:Partial<AuthUser>)=>void;login:(email:string,password:string)=>Promise<AuthUser>;logout:()=>void};
const C=createContext<AuthValue|null>(null);
export function AuthProvider({children}:{children:ReactNode}){const [user,setUser]=useState<AuthUser|null>(null);const [ready,setReady]=useState(false);
 useEffect(()=>{if(!getToken()){setReady(true);return;}authApi.me().then(r=>setUser(r.user)).catch(()=>saveToken(null)).finally(()=>setReady(true));},[]);
 const updateUser=(patch:Partial<AuthUser>)=>setUser(old=>old?({...old,...patch}):old);
 const value=useMemo<AuthValue>(()=>({user,ready,updateUser,login:async(email,password)=>{const r=await authApi.login(email,password);if(r.user.role==="user")throw new Error("This portal is for administrators and astrologers only.");saveToken(r.token);setUser(r.user);return r.user;},logout:()=>{saveToken(null);setUser(null);}}),[user,ready]);
 return <C.Provider value={value}>{children}</C.Provider>;
}
export function useAuth(){const v=useContext(C);if(!v)throw new Error("useAuth must be used inside AuthProvider");return v;}
