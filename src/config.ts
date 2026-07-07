import {OpenAI} from "openai";
import {createClient} from "@supabase/supabase-js";
//import {createClient} from "@supabase/supabase-js";


/** OpenAI Config **/
if(!import.meta.env.VITE_OPENAI_API_KEY) throw new Error("OPENAI_API_KEY environment variable missing");
export const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true
});

/** Supabase config **/
if(!import.meta.env.VITE_SUPABASE_API_KEY) throw new Error("VITE_SUPABASE_API_KEY environment variable missing");
if(!import.meta.env.VITE_SUPABASE_URL) throw new Error("VITE_SUPABASE_API_KEY environment variable missing");
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL,import.meta.env.VITE_SUPABASE_API_KEY);