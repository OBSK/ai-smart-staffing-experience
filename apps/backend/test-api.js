/**
 * Ejemplo de cómo usar el endpoint /llm
 */

const API_URL = 'http://localhost:3001/llm';

async function testLLM() {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          { role: 'user', content: 'Hola, ¿puedes explicarme qué es JavaScript en una frase?' }
        ]
      })
    });

    const data = await response.json();
    console.log('Respuesta completa:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}

testLLM();
