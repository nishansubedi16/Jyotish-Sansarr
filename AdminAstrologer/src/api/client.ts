const TOKEN_KEY = "token";
export function getToken(){ return localStorage.getItem(TOKEN_KEY); }
export function saveToken(token:string|null){ if(token) localStorage.setItem(TOKEN_KEY,token); else localStorage.removeItem(TOKEN_KEY); }
export class ApiError extends Error { constructor(message:string, public status:number){super(message)} }
export async function api<T>(method:string,path:string,body?:unknown):Promise<T>{
  const headers:Record<string,string>={"Content-Type":"application/json"}; const token=getToken(); if(token) headers.Authorization=`Bearer ${token}`;
  let response:Response; try { response=await fetch(`/api${path}`,{method,headers,body:body===undefined?undefined:JSON.stringify(body)}); } catch { throw new ApiError("Cannot connect to Jyotish Sansar backend. Check that it is running on port 5000.",0); }
  const data=await response.json().catch(()=>({})); if(!response.ok) throw new ApiError(data.message||"Request failed",response.status); return data as T;
}
