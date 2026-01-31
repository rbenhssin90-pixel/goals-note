
import { GoogleGenAI } from "@google/genai";
import { Task, Goal } from "../types";

export const generateWeeklyReport = async (tasks: Task[], goals: Goal[], lang: 'ar' | 'en' = 'ar'): Promise<string> => {
  // Always use exact initialization with process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const completedGoals = goals.filter(g => g.completed).length;
  const totalGoals = goals.length;

  const prompt = `
    You are a smart productivity coach. Analyze the user's weekly progress based on the following:
    - Tasks Completed: ${completedTasks} of ${totalTasks}
    - Goals Achieved: ${completedGoals} of ${totalGoals}
    
    Tasks are: ${tasks.map(t => `${t.title} (${t.completed ? 'Done' : 'Pending'})`).join(', ')}
    
    Requirements:
    1. Overall performance evaluation in a motivating tone.
    2. Estimated achievement percentage.
    3. Three practical tips for next week.
    
    Language Requirement: Respond exclusively in ${lang === 'ar' ? 'Arabic' : 'English'}.
    Keep it professional, well-formatted, and concise.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Extracting text output from GenerateContentResponse using .text property
    return response.text || (lang === 'ar' ? "عذراً، تعذر إنشاء التقرير حالياً." : "Sorry, report generation failed.");
  } catch (error) {
    console.error("Gemini Error:", error);
    return lang === 'ar' 
      ? "حدث خطأ أثناء التواصل مع الذكاء الاصطناعي. يرجى المحاولة لاحقاً." 
      : "Error connecting to AI. Please try again later.";
  }
};
