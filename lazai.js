import { Agent } from "alith";
import 'dotenv/config';
 

if (!process.env.GROQ_API_KEY) {
  throw new Error("Missing GROQ_API_KEY in environment");
}


const agent = new Agent({
    
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
  baseUrl: "https://api.groq.com/openai/v1",
  
});
 
(async () => {
  console.log("response",await agent.prompt("What is LazAI?"));
})();
 