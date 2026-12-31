import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
export async function POST(req:Request){
 try{
  const body=await req.json();
  if(!body?.recipient?.trim()||!body?.sender?.trim()) return NextResponse.json({error:"Recipient and sender names are required."},{status:400});
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({error:"Database is not configured. Add Supabase environment variables before publishing."},{status:503});
  const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  const {data,error}=await db.from("gifts").insert({recipient_name:body.recipient,sender_name:body.sender,payload:body,is_published:true}).select("id,share_token").single();
  if(error) throw error;
  const base=process.env.NEXT_PUBLIC_APP_URL||new URL(req.url).origin;
  return NextResponse.json({id:data.id,url:`${base}/g/${data.share_token}`});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Could not create gift."},{status:500})}
}