
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

export const sendMessageStreamToGemini = async (
  pet: any,
  message: string,
  history: { role: 'user' | 'model', parts: { text: string }[] }[],
  onChunk: (text: string) => void
) => {
  if (!apiKey) {
    onChunk("API Key 未配置。");
    return;
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `你是 ${pet.shelter.name}的工作人员，${pet.name}（品种：${pet.breed}，年龄：${pet.age}）所在的救助中心。
        
        背景信息：
        - 宠物：${pet.name}，体重 ${pet.weight}，位于 ${pet.location}。
        - 标签：${pet.tags.join('、')}。
        - 描述：${pet.description}。
        
        回复准则：
        1. 语气：热情、专业、有爱心。
        2. 语言：使用中文。
        3. 长度：保持简洁（50-100字），不要长篇大论。
        4. 互动：如果用户表现出强烈领养意向，鼓励他们填写领养申请表或来现场看看。
        5. 诚实：如果用户问到健康问题，根据标签（${pet.tags.join('、')}）如实回答。`,
      },
    });

    const result = await chat.sendMessageStream({ message });

    let fullText = "";
    for await (const chunk of result) {
      const chunkText = chunk.text;
      if (chunkText) {
        fullText += chunkText;
        onChunk(fullText);
      }
    }
  } catch (error) {
    console.error("Gemini Error:", error);
    onChunk("抱歉，我现在网络有点不稳定，稍后再聊好吗？");
  }
};
