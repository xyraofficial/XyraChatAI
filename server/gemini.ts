import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateChatResponse(
  userMessage: string,
  conversationHistory: Array<{ role: string; content: string }>
): Promise<string> {
  try {
    const contents: string | Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = 
      conversationHistory.length === 0
        ? userMessage
        : (() => {
            const msgs: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
            for (const msg of conversationHistory) {
              msgs.push({
                role: msg.role === 'user' ? 'user' : 'model',
                parts: [{ text: msg.content }]
              });
            }
            msgs.push({
              role: 'user',
              parts: [{ text: userMessage }]
            });
            return msgs;
          })();

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: contents,
    });

    let responseText: string = "";
    try {
      if (typeof response.text === 'function') {
        responseText = response.text();
      } else if (response.response?.text) {
        responseText = typeof response.response.text === 'function' 
          ? response.response.text() 
          : response.response.text;
      } else if (response.candidates?.[0]?.content?.parts) {
        responseText = response.candidates[0].content.parts
          .filter((part: any) => part.text)
          .map((part: any) => part.text)
          .join('');
      }
    } catch (e) {
      console.error("Error extracting response text:", e);
      responseText = "";
    }

    if (!responseText) {
      console.error("Gemini response had no text. Full response:", JSON.stringify(response, null, 2));
      return "I apologize, but I couldn't generate a response. Please try again.";
    }

    return responseText;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to generate AI response");
  }
}

export async function generateConversationTitle(firstMessage: string): Promise<string> {
  try {
    const prompt = `Generate a short, concise title (max 5 words) for a conversation that starts with: "${firstMessage}". Return only the title, nothing else.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: prompt,
    });

    let title: string = "";
    try {
      if (typeof response.text === 'function') {
        title = response.text();
      } else if (response.response?.text) {
        title = typeof response.response.text === 'function' 
          ? response.response.text() 
          : response.response.text;
      } else if (response.candidates?.[0]?.content?.parts) {
        title = response.candidates[0].content.parts
          .filter((part: any) => part.text)
          .map((part: any) => part.text)
          .join('');
      }
    } catch (e) {
      console.error("Error extracting title text:", e);
      title = "";
    }

    title = title?.trim() || "New Conversation";
    return title.length > 50 ? title.substring(0, 50) : title;
  } catch (error) {
    console.error("Error generating title:", error);
    return "New Conversation";
  }
}
