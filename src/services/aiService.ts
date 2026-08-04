interface GeminiCandidateContentArray {
  text?: string
}

interface GeminiCandidateContentObject {
  parts?: Array<{ text: string }>
}

type GeminiCandidateContent = GeminiCandidateContentArray[] | GeminiCandidateContentObject

interface GeminiResponse {
  candidates?: Array<{
    content?: GeminiCandidateContent
  }>
  error?: {
    message?: string
  }
}

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: {
    content: string
  }
  suggestions: {
    items: string[]
  }
  extraIncome: {
    items: string[]
  }
  investment: {
    items: string[]
  }
  motivation: {
    content: string
  }
}

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL_NAME = 'gemini-flash-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`

const callGeminiAPI = async (prompt: string) => {
  if (!API_KEY) {
    throw new Error(
      'Chave de API Gemini não configurada. Defina VITE_GEMINI_API_KEY no arquivo .env',
    )
  }

  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    }),
  })

  const responseData = (await response.json()) as GeminiResponse

  if (!response.ok) {
    const errorMessage = responseData?.error?.message || `Erro na requisição: ${response.status}`
    throw new Error(`Gemini API: ${errorMessage}`)
  }

  return responseData
}

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)

  const candidateContent = response.candidates?.[0]?.content

  const text = Array.isArray(candidateContent)
    ? candidateContent[0]?.text
    : candidateContent?.parts?.[0]?.text

  if (!text) {
    throw new Error('Resposta inesperada da Gemini: campo de texto não encontrado')
  }

  try {
    return JSON.parse(text) as InsightData
  } catch {
    throw new Error(
      'Resposta da Gemini não é um JSON válido. Verifique a chave, o modelo e o prompt.',
    )
  }
}
