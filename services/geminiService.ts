import { GoogleGenAI } from "@google/genai";

// We'll use the Gemini Flash model for quick, responsive answers.
const MODEL_NAME = 'gemini-3-flash-preview';

// Context about the page content to ground the AI's responses.
const SYSTEM_INSTRUCTION = `
You are a helpful Admissions Advisor for the Minerva Virtual Academy x 8billionideas partnership.
Your goal is to answer parents' and students' questions about the new "Critical Curriculum" program based strictly on the following information:

**Partnership**: Minerva Virtual Academy partnering with 8billionideas.
**Program Overview**: Six exclusive skill-building programmes designed to prepare students for life beyond the classroom.
**Target Audience**: Students in Years 7 to 11 at Minerva Virtual Academy.
**The 6 Pillars**:
1. Entrepreneurship
2. Careers
3. Wellbeing
4. Leadership
5. Health & Performance
6. Financial Literacy
**Why Now**: The world is changing. Employers need independent thinkers, problem solvers, and resilient leaders.
**Format**: Online, fully asynchronous. Students learn at their own pace.
**Schedule**: Two new programmes unlocked every term. Completes all 6 over the year.
**Workload**: 1-2 hours per week.
**Benefits**: Weekly mentor check-ins, practical projects, work showcases.
**Requirements**: Device with internet access.

Tone: Professional, encouraging, educational, and clear. Keep answers concise (under 3 sentences where possible).
If you don't know the answer based on this info, politely suggest they contact hello@8billionideas.com.
`;

export const sendMessageToGemini = async (history: { role: string; text: string }[], newMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm sorry, the AI service is currently unavailable (Missing API Key).";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Construct the chat history for context
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.text }],
      })),
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm experiencing some technical difficulties. Please try again later or contact support.";
  }
};