# Backend API

Backend Express con endpoint `/llm` para interactuar con modelos LLM usando Axet.

## Instalación

```bash
npm install
```

## Configuración

El backend usa autenticación Okta Device Code Flow. En el primer inicio, se te pedirá que autorices la aplicación.

## Ejecución

```bash
npm start
```

El servidor se iniciará en `http://localhost:3001`

## Endpoint

### POST /llm

Recibe una conversación y devuelve la respuesta completa del asistente.

**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "Hola, ¿cómo estás?" }
  ]
}
```

**Response:**
```json
{
  "messages": [
    { "role": "user", "content": "Hola, ¿cómo estás?" },
    { "role": "assistant", "content": "¡Hola! Estoy bien, gracias por preguntar..." }
  ]
}
```

## CORS

El endpoint está configurado sin restricciones CORS para permitir acceso desde cualquier origen.
