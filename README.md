##  Installation

## Clone or download this repo (or copy the script).

Install dependencies:

``bash 
npm install alith dotenv
``
## Set your Groq API Key:

 Create a .env file in the project root:

 GROQ_API_KEY=your_groq_api_key_here



## Run the Agent

``bash 
node index.js
``

Example Input: 

Request: "What is LazAI?"

Example output:

response: LazAI is a decentralized inference network that allows developers...

## Configuration

You can change the model in the script:

const agent = new Agent({
  model: "llama3-70b-8192",   // alternative supported model
  apiKey: process.env.GROQ_API_KEY,
  baseUrl: "https://api.groq.com/openai/v1",
});

## Debugging

If your API key isn’t set, you’ll see:

Error: Missing GROQ_API_KEY in environment
    