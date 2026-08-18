import express from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'MISSING_API_KEY',
});

// Generate Campaign Strategy & Text
app.post('/api/generate-campaign', async (req, res) => {
  try {
    const { name, product, offer, audience, objective, platforms, brandMemory } = req.body;

    const prompt = `
      You are an expert AI Creative Director. 
      Create a highly professional advertising campaign based on the following brief:
      
      Campaign Name: ${name}
      Product/Service: ${product}
      Primary Offer: ${offer}
      Target Audience: ${audience}
      Objective: ${objective}
      Platforms: ${platforms}
      Brand Context (if any): ${brandMemory || 'Standard modern professional'}

      Return a JSON object containing:
      1. strategy: objective, target, offer, platforms
      2. creativeSet: Exactly 3 visual ad concepts. Include the platform type (e.g., "Hero Ad", "Instagram Story"), aspect ratio ("16:9", "1:1", or "9:16"), and a highly detailed image prompt that an AI image generator (Imagen 3) can use to create the final ad graphic. DO NOT INCLUDE TEXT IN THE IMAGE PROMPT. Make the visual purely photographic or graphic without typography.
      3. copySet: Exactly 3 ad copy variations with a hook, body text, and CTA.
      4. videoConcept: A concept for a short-form video (TikTok/Reel/Short) with a title, a short script/voiceover, and visual instructions.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strategy: {
              type: Type.OBJECT,
              properties: {
                objective: { type: Type.STRING },
                target: { type: Type.STRING },
                offer: { type: Type.STRING },
                platforms: { type: Type.STRING }
              }
            },
            creativeSet: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  aspectRatio: { type: Type.STRING, enum: ['16:9', '1:1', '9:16'] },
                  imagePrompt: { type: Type.STRING }
                }
              }
            },
            copySet: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hook: { type: Type.STRING },
                  body: { type: Type.STRING },
                  cta: { type: Type.STRING }
                }
              }
            },
            videoConcept: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                script: { type: Type.STRING },
                visualInstructions: { type: Type.STRING }
              }
            }
          }
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Campaign Gen Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Generate Individual Ad Images
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt, aspectRatio } = req.body;
    
    // Map standard ratios to Imagen 3 allowed formats if needed
    // Allowed values: "1:1", "3:4", "4:3", "9:16", "16:9"
    let aspect = aspectRatio || '1:1';
    
    const response = await ai.models.generateImages({
      model: 'imagen-3.0-generate-002',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspect
      }
    });

    const imageBytes = response.generatedImages[0].image.imageBytes;
    res.json({ image: `data:image/jpeg;base64,${imageBytes}` });
  } catch (error: any) {
    console.error('Image Gen Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Setup Vite / Static Serving
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist/index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

startServer();
