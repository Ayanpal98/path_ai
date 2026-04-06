import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, Roadmap, RoadmapPhase, RoadmapTask } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateRoadmap(profile: UserProfile): Promise<Roadmap> {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `Generate a detailed career roadmap for a user with the following profile:
    Goal: ${profile.goal}
    Level: ${profile.level}
    Skills: ${profile.skills.join(", ")}
    Education: ${profile.education}
    Availability: ${profile.dailyAvailability}
    Timeline: ${profile.timeline}
    Constraints: ${profile.constraints}

    Divide the roadmap into 5 phases: Foundation, Skill Building, Specialization, Job Readiness, Career Growth.
    For each phase, include a list of tasks with difficulty, time estimate, and expected outcome.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          phases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["pending", "in-progress", "completed"] },
                progress: { type: Type.NUMBER },
                skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                tasks: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
                      timeEstimate: { type: Type.STRING },
                      outcome: { type: Type.STRING },
                      completed: { type: Type.BOOLEAN },
                    },
                    required: ["id", "title", "description", "difficulty", "timeEstimate", "outcome", "completed"],
                  },
                },
              },
              required: ["id", "title", "description", "status", "progress", "skills", "tasks"],
            },
          },
          currentPhaseId: { type: Type.STRING },
          currentTaskId: { type: Type.STRING },
        },
        required: ["phases", "currentPhaseId", "currentTaskId"],
      },
    },
  });

  const roadmapData = JSON.parse(response.text);
  return {
    userId: profile.id,
    ...roadmapData,
  };
}

export async function getCoachAdvice(roadmap: Roadmap, currentTask: RoadmapTask, userMessage?: string): Promise<string> {
  const prompt = userMessage 
    ? `The user is asking: "${userMessage}". Context: They are currently working on "${currentTask.title}" in their career roadmap. Provide advice, motivation, and next steps.`
    : `The user is currently on the task: "${currentTask.title}" (${currentTask.description}). Provide a quick "Next Step" suggestion and some motivation.`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      systemInstruction: "You are a world-class career coach. Your advice is premium, practical, and highly motivating. Always focus on the 'Next Step'.",
    },
  });

  return response.text;
}
