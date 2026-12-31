import OpenAI from "openai";

const openai = new OpenAI({ baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/" });

export default openai;
