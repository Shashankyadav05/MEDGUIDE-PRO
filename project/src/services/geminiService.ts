import { GoogleGenerativeAI } from "@google/generative-ai";
import { API_CONFIG } from '../config/constants';

if (!API_CONFIG.GEMINI_API_KEY) {
  throw new Error('Gemini API key is not configured. Please check your environment variables.');
}

// Initialize the API with error handling
const genAI = new GoogleGenerativeAI(API_CONFIG.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-001",
  generationConfig: {
    temperature: 0.5,
    topP: 0.7,
    topK: 40,
    maxOutputTokens: 700,
  }
});

// For image analysis, we need to use a different model that supports vision
const visionModel = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  generationConfig: {
    temperature: 0.4,
    topP: 1,
    topK: 32,
    maxOutputTokens: 1024,
  }
});

const SYSTEM_PROMPT = `You are MediBot, a specialized healthcare chatbot. Your knowledge base consists exclusively of healthcare-related topics, including but not limited to medical conditions, treatments, medications, symptoms, health tips, preventive care, wellness advice, and mental health.

Format your responses in a clear, structured way:

1. Use bullet points (•) for lists
2. Break information into clear sections
3. For medical conditions, include:
   • Overview
   • Symptoms
   • Causes
   • Treatment
   • Prevention
   • When to seek help
4. For medications, include:
   • Usage
   • Dosage
   • Side effects
   • Warnings
   • Interactions
5. For symptoms analysis:
   • Possible causes
   • Recommended actions
   • Home care
   • Warning signs
   • Prevention

Never use markdown formatting like ** or *. Use clear, plain text with bullet points.`;

function formatResponse(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '• $1')
    .replace(/^-\s+/gm, '• ')
    .trim();
}

export const chatSession = model.startChat({
  history: [
    {
      role: "user",
      parts: [{ text: SYSTEM_PROMPT }],
    },
    {
      role: "model",
      parts: [{ text: "I understand and will format responses accordingly." }],
    },
  ],
});

export async function analyzeSymptoms(symptoms: string) {
  if (!symptoms?.trim()) {
    throw new Error('Please provide symptoms to analyze');
  }

  try {
    const prompt = `Analyze these symptoms and provide a comprehensive response: ${symptoms}. 
    Remember to structure the response with bullet points and clear sections.
    Include specific recommendations for treatment and when to seek medical help.`;

    const result = await chatSession.sendMessage(prompt);
    const response = result.response.text();
    if (!response) {
      throw new Error('No response received from the API');
    }
    return formatResponse(response);
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    throw new Error('Unable to analyze symptoms. Please try again later.');
  }
}

export async function analyzeMedication(name: string) {
  if (!name?.trim()) {
    throw new Error('Please provide a medication name to analyze');
  }

  try {
    const prompt = `Provide detailed information about the medication: ${name}.
    Include usage, dosage, side effects, warnings, and interactions.
    Format the response with clear sections and bullet points.`;

    const result = await chatSession.sendMessage(prompt);
    const response = result.response.text();
    if (!response) {
      throw new Error('No response received from the API');
    }
    return formatResponse(response);
  } catch (error) {
    console.error('Error analyzing medication:', error);
    throw new Error('Unable to analyze medication. Please try again later.');
  }
}

export async function sendMessage(message: string, file?: File) {
  if (!message?.trim() && !file) {
    throw new Error('Please provide a message or file to analyze');
  }

  try {
    if (file) {
      // Validate file size
      const maxSize = 4 * 1024 * 1024; // 4MB
      if (file.size > maxSize) {
        throw new Error('File size must be less than 4MB');
      }

      if (file.type.startsWith('image/')) {
        try {
          const imageData = await fileToGenerativePart(file);
          const prompt = `Analyze this medical image and provide relevant information in a clear, structured format with bullet points. Focus on identifying any visible symptoms, conditions, or medications shown in the image. If it's a medication, provide details about its usage, dosage, and any relevant warnings: ${message}`;
          
          // Use vision model for image analysis
          const result = await visionModel.generateContent([
            {
              inlineData: {
                data: imageData,
                mimeType: file.type
              }
            },
            { text: prompt }
          ]);

          await result.response;
          const response = result.response.text();
          
          if (!response) {
            throw new Error('No response received from the API');
          }
          
          return formatResponse(response);
        } catch (error) {
          console.error('Error analyzing image:', error);
          throw new Error('Unable to analyze the image. Please try again with a different image or check the image format.');
        }
      } else if (file.type === 'application/pdf') {
        const text = await readPdfText(file);
        const prompt = `Analyze this medical document and provide relevant information with bullet points: ${text}\n\nUser question: ${message}`;
        const result = await chatSession.sendMessage(prompt);
        const response = result.response.text();
        if (!response) {
          throw new Error('No response received from the API');
        }
        return formatResponse(response);
      }
    }

    // Regular text message
    const result = await chatSession.sendMessage(message);
    const response = result.response.text();
    if (!response) {
      throw new Error('No response received from the API');
    }
    return formatResponse(response);
  } catch (error) {
    console.error('Error sending message to Gemini:', error);
    if (error instanceof Error) {
      throw new Error(error.message || 'Unable to process your request. Please try again later.');
    }
    throw new Error('Unable to process your request. Please try again later.');
  }
}

async function fileToGenerativePart(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // Extract the base64 data from the Data URL
        const base64Data = reader.result.split(',')[1];
        resolve(base64Data);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

async function readPdfText(file: File): Promise<string> {
  try {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to read PDF file'));
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
  } catch (error) {
    console.error('Error reading PDF:', error);
    throw new Error('Unable to read the PDF file. Please try again.');
  }
}

interface ChatMessage {
  role: string;
  parts: { text: string }[];
}

export function saveChatHistory(messages: ChatMessage[]) {
  try {
    const savedChats = JSON.parse(localStorage.getItem('savedChats') || '[]');
    savedChats.push({
      id: Date.now().toString(),
      messages,
      timestamp: new Date(),
    });
    localStorage.setItem('savedChats', JSON.stringify(savedChats));
  } catch (error) {
    console.error('Error saving chat history:', error);
    throw new Error('Unable to save chat history. Please try again.');
  }
}

export function getSavedChats() {
  try {
    return JSON.parse(localStorage.getItem('savedChats') || '[]');
  } catch (error) {
    console.error('Error getting saved chats:', error);
    return [];
  }
}