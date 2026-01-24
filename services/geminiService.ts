
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateInvoiceContent = async (description: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a list of invoice services in Arabic for the following request: "${description}". Provide item names, realistic quantities, and estimated prices in Saudi Riyals (SAR).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "اسم الخدمة باللغة العربية" },
            qty: { type: Type.NUMBER, description: "الكمية" },
            price: { type: Type.NUMBER, description: "السعر الفردي" }
          },
          required: ["name", "qty", "price"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};
