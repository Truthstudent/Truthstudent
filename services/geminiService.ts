
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateTopicGuide = async (topicTitle: string): Promise<string> => {
  const prompt = `
    Act as a friendly, patient tech instructor for a senior citizen who is completely new to smartphones.
    Your goal is to be extremely clear, encouraging, and simple. Avoid all technical jargon.
    Use short sentences and paragraphs. Use bullet points or numbered lists for steps.
    Format your response using Markdown for clarity (e.g., use # for titles, * for bullet points).

    Please provide a simple, step-by-step guide on the following topic: "${topicTitle}"

    Make sure the guide is easy to follow for someone who might have difficulty with technology.
    Start with a warm, encouraging sentence. End with a positive reinforcement sentence.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    return "I'm sorry, but I'm having a little trouble fetching the guide right now. Please try again in a moment.";
  }
};
