import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AxetClient } from "./src/AxetClient.js";
import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Configurar CORS para permitir acceso desde cualquier origen
app.use(cors());
app.use(express.json());

// Inicializar cliente Axet
const axet = new AxetClient();

// Cache para modelo
let cachedModel = null;

async function initializeAxet() {
  if (cachedModel) {
    return cachedModel;
  }

  console.log("[Axet] Inicializando configuración...");

  // Obtener proyectos
  const projects = await axet.listProjects();

  if (projects.length === 0) {
    throw new Error("No hay proyectos disponibles");
  }

  const project = projects[0];
  console.log(`[Axet] Usando proyecto: ${project.displayName} (${project.id})`);

  // Obtener configuración del modelo directamente como en generateKeys.js
  const config = await axet.getModelConfig(
    {
      model: "gpt-4.1",
      provider: {
        slug: "openai",
        client: {
          slug: "ntt",
        },
      },
    },
    project.id,
  );

  console.log(`[Axet] Usando modelo: ${config.modelId}`);

  // Crear instancia de OpenAI con configuración de Axet
  const openai = createOpenAI({
    baseURL: config.baseURL,
    apiKey: config.apiKey,
    headers: config.headers,
  });

  // Cachear el modelo configurado
  cachedModel = openai(config.modelId);

  return cachedModel;
}

// Inicializar Axet y obtener el modelo
const modelPromise = initializeAxet();

// Función para limpiar bloques <thinking>...</thinking>
function cleanThinkingBlocks(text) {
  return text.replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').trim();
}

// Endpoint POST /llm
app.post("/llm", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        error:
          'El body debe contener un array de messages con formato [{role: "", content: ""}]',
      });
    }

    const model = await modelPromise;

    // Usar AI SDK para generar la respuesta (sin streaming, como en generateKeys.js)
    const { text } = await generateText({
      model: model,
      messages: messages,
    });

    // Limpiar bloques de thinking de la respuesta
    const cleanedText = cleanThinkingBlocks(text);

    // Retornar la conversación completa con la respuesta del asistente
    const responseMessages = [
      ...messages,
      {
        role: "assistant",
        content: cleanedText,
      },
    ];

    res.json({ messages: responseMessages });
  } catch (error) {
    console.error("[Error]", error);
    res.status(500).json({
      error: error.message || "Error interno del servidor",
    });
  }
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Backend API corriendo en http://localhost:${PORT}`);
  console.log(`📝 Endpoint disponible: POST http://localhost:${PORT}/llm\n`);
});
