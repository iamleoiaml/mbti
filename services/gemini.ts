
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePersonalityDescription(mbti: string, character: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `MBTI 유형인 "${mbti}"와 캐릭터 명칭인 "${character}"를 바탕으로, 이 유형의 특징을 아주 귀엽고 따뜻한 말투로 설명해주세요. 
      어린아이를 위한 동화 같은 느낌의 한 문단(3-4문장)으로 작성해주세요. 한국어로 작성하세요.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text || "당신은 아주 특별하고 멋진 사람이에요! 세상에 단 하나뿐인 당신만의 매력을 가지고 있답니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "당신은 따뜻한 마음과 맑은 영혼을 가진 멋진 친구예요. 주변 사람들에게 행복을 전해주는 소중한 존재랍니다.";
  }
}
