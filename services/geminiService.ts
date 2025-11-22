import { GoogleGenAI, Type } from "@google/genai";
import { GradingResult, RubricBand } from "../types";
import { RUBRIC_TEXT } from "../constants";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const gradeEssay = async (
  topicText: string,
  essayText: string,
  topicImageBase64?: string,
  essayImageBase64?: string
): Promise<GradingResult> => {
  
  const model = "gemini-2.5-flash"; 

  const schema = {
    type: Type.OBJECT,
    properties: {
      score: { type: Type.NUMBER, description: "The final score out of 15." },
      band: { 
        type: Type.STRING, 
        enum: Object.values(RubricBand),
        description: "The band classification based on the score."
      },
      summary: { type: Type.STRING, description: "A brief 2-3 sentence overall summary of the essay performance." },
      criteria: {
        type: Type.OBJECT,
        properties: {
          content: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER, description: "Score out of 10 for this specific criterion." },
              feedback: { type: Type.STRING }
            },
            required: ["score", "feedback"]
          },
          grammar: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER, description: "Score out of 10 for this specific criterion." },
              feedback: { type: Type.STRING }
            },
            required: ["score", "feedback"]
          },
          coherence: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER, description: "Score out of 10 for this specific criterion." },
              feedback: { type: Type.STRING }
            },
            required: ["score", "feedback"]
          },
          format: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER, description: "Score out of 10 for this specific criterion." },
              feedback: { type: Type.STRING }
            },
            required: ["score", "feedback"]
          }
        },
        required: ["content", "grammar", "coherence", "format"]
      },
      improvements: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "3 specific actionable bullet points for improvement."
      },
      correctedSnippet: {
        type: Type.STRING,
        description: "Rewrite one sentence or small paragraph from the essay that had errors, showing the corrected version."
      },
      revisedEssay: {
        type: Type.STRING,
        description: "A full rewritten version of the student's essay, fixing errors and improving flow while maintaining the original ideas."
      },
      modelEssay: {
        type: Type.STRING,
        description: "A high-quality, band 1 (14-15 points) example essay written based on the provided topic/chart."
      }
    },
    required: ["score", "band", "summary", "criteria", "improvements", "revisedEssay", "modelEssay"]
  };

  const prompt = `
    You are an expert grader for the Chinese Graduate Entrance Exam (English II), specifically Part B (Graph/Chart Writing).
    
    Your task is to grade the student's essay based strictly on the provided rubric.
    
    Rubric:
    ${RUBRIC_TEXT}

    Topic Description (User provided):
    ${topicText || "No specific text description provided. Rely on the image if present, or grade based on general structure if no context."}

    Student Essay Input:
    ${essayText ? `The student typed: "${essayText}"` : "The student provided an image of their essay."}
    ${essayImageBase64 ? "An image of the essay is attached. Please transcribe and grade it." : ""}

    Instructions:
    1. Analyze the essay for Content (relevance to graph), Grammar/Vocabulary, Coherence, and Format.
    2. Be strict but fair, mimicking a professional examiner.
    3. If the essay is provided as an image, do your best to read the handwriting.
    4. Provide a 'Revised Version' of the user's essay that corrects mistakes.
    5. Provide a 'Model Essay' (Fan Wen) that would score a perfect 15 for this specific topic.
    6. Provide the output in JSON format.
  `;

  const parts: any[] = [{ text: prompt }];

  if (topicImageBase64) {
    const cleanBase64 = topicImageBase64.split(',')[1] || topicImageBase64;
    parts.push({
      inlineData: {
        mimeType: "image/png",
        data: cleanBase64
      }
    });
  }

  if (essayImageBase64) {
    const cleanBase64 = essayImageBase64.split(',')[1] || essayImageBase64;
    parts.push({
      inlineData: {
        mimeType: "image/png",
        data: cleanBase64
      }
    });
  }

  try {
    const response = await genAI.models.generateContent({
      model: model,
      contents: {
        parts: parts
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.3,
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response from AI");

    return JSON.parse(resultText) as GradingResult;

  } catch (error) {
    console.error("Grading failed:", error);
    throw error;
  }
};