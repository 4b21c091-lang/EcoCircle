
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function identifyBottle(base64Image: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { text: "分析此物體。判斷它是否為適合回收的『透明 PET 塑膠瓶』。容量必須在 250ml 至 2000ml 之間。若符合所有條件，isValid 為 true。請返回 JSON 格式，包含：'isValid' (布林值)、'confidence' (信心度 0-1)、'reason' (繁體中文說明原因，需提及估計容量)、'pointsEarned' (獲得點數 1-10)。" }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValid: { type: Type.BOOLEAN },
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            pointsEarned: { type: Type.NUMBER }
          },
          required: ["isValid", "confidence", "reason", "pointsEarned"]
        }
      }
    });

    const text = response.text?.trim();
    if (!text) throw new Error("AI response is empty");
    return JSON.parse(text);
  } catch (error) {
    console.error("AI 辨識錯誤:", error);
    return { isValid: false, reason: "無法辨識物體，請確保瓶身清晰且背景單純。", confidence: 0, pointsEarned: 0 };
  }
}
