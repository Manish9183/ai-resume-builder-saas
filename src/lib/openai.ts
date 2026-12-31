import OpenAI from "openai";

const openai = new OpenAI({ baseURL: "https://api.groq.com/openai/v1" });

export default openai;
