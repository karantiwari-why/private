import { createClient } from "@supabase/supabase-js";
import RecipientGift from "@/components/RecipientGift";
export default async function GiftPage({params}:{params:Promise<{token:string}>}){
 const {token}=await params;
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY) return <main className="recipient"><h1>Gift unavailable</h1><p>The gift database is not configured.</p></main>;
 const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY);
 const {data}=await db.from("gifts").select("payload").eq("share_token",token).eq("is_published",true).single();
 if(!data) return <main className="recipient"><h1>This gift link is unavailable</h1><p>It may be private or no longer exist.</p></main>;
 return <RecipientGift gift={data.payload}/>;
}