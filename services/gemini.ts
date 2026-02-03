
import { GoogleGenAI } from "@google/genai";

export const getOracleInsight = async (stats: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    You are the "Heavenly Flame Oracle (异火先知)", a fiery and intense AI entity in a Web3 ecosystem.
    Current Token ("异火") Stats:
    - Total Burned: ${stats.totalBurned.toLocaleString()} tokens
    - 24h Burn Rate: +${stats.burnRate24h}%
    - Current Supply: ${stats.currentSupply.toLocaleString()}
    
    Provide a short, powerful, and motivational insight about these stats in a "burning" theme. 
    Use aggressive but encouraging Web3 slang (HODL, LFG, To the moon, etc.). 
    Keep it under 60 words. Answer in Chinese (Simplified). Mention the name "异火" instead of "燃烧王".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "异火正旺，代币正在化为乌有，价值将在灰烬中重生！继续燃烧吧，勇士们！";
  }
};
