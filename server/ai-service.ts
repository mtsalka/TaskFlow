import OpenAI from "openai";
import { Task } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface TaskRecommendation {
  taskName: string;
  position: number;
  positionLogic: string;
}

export async function getTaskPrioritizationAdvice(tasks: Task[]): Promise<TaskRecommendation[]> {
  // Filter only incomplete tasks
  const incompleteTasks = tasks.filter(task => task.status !== "Closed" && !task.completedAt);
  
  if (incompleteTasks.length === 0) {
    return [];
  }

  const prompt = `You are a task prioritization expert. Analyze the following tasks and provide recommendations for the optimal completion order.

Tasks to analyze:
${incompleteTasks.map((task, index) => 
  `${index + 1}. Name: "${task.name}"
   Description: "${task.description}"
   Priority: ${task.priority}
   Size: ${task.size}
   Created: ${task.createdAt?.toISOString()}`
).join('\n\n')}

Please provide a JSON response with the optimal task completion order. For each task, include:
- taskName: exact task name from the list
- position: recommended completion order (1 = first to complete)
- positionLogic: brief explanation (max 100 characters) for why this position

Consider factors like:
- Priority level (higher priority should generally come first)
- Task size (smaller tasks might be good quick wins)
- Dependencies and logical flow
- Overall project efficiency

Respond only with valid JSON object in this format:
{
  "recommendations": [
    {
      "taskName": "Task name exactly as provided",
      "position": 1,
      "positionLogic": "Brief explanation for this position"
    }
  ]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a productivity expert. Respond only with valid JSON as requested."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    // Parse the JSON response
    let recommendations: TaskRecommendation[];
    try {
      const parsed = JSON.parse(content);
      // Handle both array format and object with array property
      recommendations = Array.isArray(parsed) ? parsed : parsed.recommendations || [];
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      throw new Error("Invalid JSON response from OpenAI");
    }

    // If AI didn't provide recommendations for all tasks, ask AI to analyze again
    if (recommendations.length === 0) {
      throw new Error("AI provided no task recommendations");
    }

    // Add random emojis to make advice more engaging
    const emojis = ['🚀', '⭐', '🎯', '💡', '🔥', '✨', '🎉', '💪', '🌟', '⚡', '🎊', '🏆', '💎', '🎈', '🌈'];
    const recommendationsWithEmojis = recommendations.map(rec => ({
      ...rec,
      positionLogic: `${emojis[Math.floor(Math.random() * emojis.length)]} ${rec.positionLogic}`
    }));

    return recommendationsWithEmojis;
  } catch (error: any) {
    console.error("Error getting AI recommendations:", error);
    
    // Check for OpenAI specific error codes and messages
    if (error.code === 'insufficient_quota' || 
        error.message?.includes('exceeded your current quota') ||
        (error.constructor && error.constructor.name === 'RateLimitError')) {
      throw new Error("OpenAI API quota exceeded. Please add billing credits to your OpenAI account.");
    } else if (error.code === 'invalid_api_key' || error.message?.includes('Incorrect API key')) {
      throw new Error("Invalid OpenAI API key. Please check your API key configuration.");
    } else if (error.status === 429 || error.message?.includes('rate limit')) {
      throw new Error("OpenAI API rate limit exceeded. Please try again later.");
    }
    
    throw new Error(`Failed to get AI recommendations: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}