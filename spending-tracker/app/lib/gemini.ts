import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

async function fileToGenerativePart(file: string, mimeType: string) {
  return {
    inlineData: {
      data: file,
      mimeType,
    },
  };
}

export async function analyzeReceipt(image: string, mimeType: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

  const prompt = `
    Analyze the attached receipt image and return a JSON object with the following structure:
    {
      "storeName": "string",
      "date": "YYYY-MM-DD",
      "totalAmount": "float",
      "category": "string (e.g., Groceries, Electronics, Restaurant)",
      "products": [
        {
          "name": "string",
          "price": "float",
          "category": "string (be specific, e.g., Dairy, Produce, Beverage)"
        }
      ]
    }
    Do not include any introductory text or code formatting in your response, only the raw JSON.
  `;

  const imagePart = await fileToGenerativePart(image, mimeType);
  const result = await model.generateContent([prompt, imagePart]);
  const responseText = result.response.text();

  const cleanedJson = responseText.replace(/```json|```/g, "").trim();

  try {
    const parsedResponse = JSON.parse(cleanedJson);
    return parsedResponse;
  } catch (error) {
    console.error("Error parsing Gemini API response:", error);
    throw new Error("Error parsing Gemini API response");
  }
}
