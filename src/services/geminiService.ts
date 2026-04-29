import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface DiagnosisResult {
  summary: string;
  likelyIssues: {
    issue: string;
    probability: string;
    explanation: string;
    partsNeeded: {
      partName: string;
      estimatedCostRange: string;
      urgency: 'Low' | 'Medium' | 'High' | 'Immediate';
    }[];
    laborEstimate: {
      hours: string;
      typicalComplexity: string;
      notes: string;
    };
  }[];
  aiThinking: {
    interpretation: string;
    ethicalReflection: string;
  };
}

export interface VehicleInfo {
  year: string;
  make: string;
  model: string;
  vin?: string;
}

export async function decodeVin(vin: string): Promise<VehicleInfo | null> {
  try {
    const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`);
    const data = await response.json();
    const result = data.Results[0];

    if (result && result.Make) {
      return {
        year: result.ModelYear || '',
        make: result.Make || '',
        model: result.Model || '',
        vin: vin
      };
    }
    return null;
  } catch (error) {
    console.error("VIN decoding failed:", error);
    return null;
  }
}

export async function diagnoseCarProblem(
  description: string, 
  vehicle: VehicleInfo, 
  language: 'en' | 'es'
): Promise<DiagnosisResult> {
  const vehicleCtx = `${vehicle.year} ${vehicle.make} ${vehicle.model}${vehicle.vin ? ` (VIN: ${vehicle.vin})` : ''}`;
  const responseLanguage = language === 'es' ? 'Spanish' : 'English';
  
  const response = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: { 
      parts: [{ text: `Identify issues for a ${vehicleCtx} based on this description: "${description}". Respond in ${responseLanguage}.` }]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          likelyIssues: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                issue: { type: Type.STRING },
                probability: { type: Type.STRING },
                explanation: { type: Type.STRING },
                partsNeeded: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      partName: { type: Type.STRING },
                      estimatedCostRange: { type: Type.STRING },
                      urgency: { type: Type.STRING, enum: ["Low", "Medium", "High", "Immediate"] }
                    },
                    required: ["partName", "estimatedCostRange", "urgency"]
                  }
                },
                laborEstimate: {
                  type: Type.OBJECT,
                  properties: {
                    hours: { type: Type.STRING },
                    typicalComplexity: { type: Type.STRING },
                    notes: { type: Type.STRING }
                  },
                  required: ["hours", "typicalComplexity", "notes"]
                }
              },
              required: ["issue", "probability", "explanation", "partsNeeded", "laborEstimate"]
            }
          },
          aiThinking: {
            type: Type.OBJECT,
            properties: {
              interpretation: { type: Type.STRING },
              ethicalReflection: { type: Type.STRING }
            },
            required: ["interpretation", "ethicalReflection"]
          }
        },
        required: ["summary", "likelyIssues", "aiThinking"]
      },
      systemInstruction: `You are an expert master mechanic. Respond in ${responseLanguage}. Translating customer complaints into technical reality. Provide accurate parts and realistic labor estimates based specifically on the Miami, Florida automotive market. Aim for competitive community pricing (targeted rate is $145/hr). Perform a professional integrity reflection. If a VIN is provided, check for common manufacturing defects or known recalls for that specific year, make, and model and incorporate them into the findings.`
    },
  });

  if (!response.text) {
    throw new Error("Failed to generate diagnosis.");
  }

  return JSON.parse(response.text) as DiagnosisResult;
}
