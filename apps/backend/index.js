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

// Cache para configuración del modelo
let modelConfig = null;
let projectId = null;

async function initializeAxet() {
  console.log("[Axet] Inicializando configuración...");

  // Validar login al inicio
  try {
    await axet.getAccessToken();
    console.log("[Axet] Autenticación validada exitosamente");
  } catch (error) {
    console.error("[Axet] Error en autenticación inicial:", error.message);
    throw error;
  }

  // Obtener proyectos
  const projects = await axet.listProjects();

  if (projects.length === 0) {
    throw new Error("No hay proyectos disponibles");
  }

  const project = projects[0];
  projectId = project.id;
  console.log(`[Axet] Usando proyecto: ${project.displayName} (${project.id})`);

  // Guardar configuración base del modelo
  modelConfig = {
    model: "gpt-5.2-chat-latest",
    provider: {
      slug: "openai",
      client: {
        slug: "ntt",
      },
    },
  };

  console.log(`[Axet] Configuración del modelo guardada`);
}

async function getModel() {
  if (!modelConfig || !projectId) {
    throw new Error("Axet no ha sido inicializado correctamente");
  }

  // Validar y refrescar token en cada uso
  const token = await axet.getAccessToken();

  // Obtener configuración actualizada con token válido
  const config = await axet.getModelConfig(modelConfig, projectId);

  console.log(`[Axet] Token validado y modelo configurado: ${config.modelId}`);

  // Crear instancia de OpenAI con configuración actualizada
  const openai = createOpenAI({
    baseURL: config.baseURL,
    apiKey: config.apiKey,
    headers: config.headers,
  });

  return openai(config.modelId);
}

// Inicializar Axet al inicio
const initPromise = initializeAxet();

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

    // Esperar a que se complete la inicialización
    await initPromise;

    // Obtener modelo con token validado y refrescado
    const model = await getModel();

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
