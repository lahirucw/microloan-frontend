import { createClient } from '@supabase/supabase-js';
const url="https://ezixygbilbkktqgjknqk.supabase.co";
const key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV6aXh5Z2JpbGJra3RxZ2prbnFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMjY3NTgsImV4cCI6MjA3ODcwMjc1OH0.jMph7gTUrJuB_Fww2EBioOryIdD7mxqaoyLwJIvN77A";

const supabase= createClient(url,key)

export default function UploadFile(files){
    return new Promise((resolve,reject)=>{
        const timestamp = Date.now();
        const filename = timestamp+"_"+files.name;

        supabase.storage.from("images").upload(filename,files,{
            cacheControl:"3600",
            upsert:false
        }).then(()=>{
            const publicurl=supabase.storage.from("images").getPublicUrl(filename).data.publicUrl;
            resolve(publicurl);
        }).catch((err)=>{
            reject(err)
        })

    })
}