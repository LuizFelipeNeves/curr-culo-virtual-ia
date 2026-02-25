import { GoogleGenAI } from "@google/genai";
import { ResumeData } from "../store/useResumeStore";

export async function optimizeEntireResume(resumeData: ResumeData): Promise<ResumeData> {
  const apiKey = process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("VITE_GEMINI_API_KEY não configurada.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Você é um especialista em recrutamento e recursos humanos (Tech Recruiter).
Sua tarefa é otimizar os textos descritivos do currículo abaixo para torná-los mais profissionais, claros, objetivos e voltados para resultados, utilizando verbos de ação fortes.
Mantenha o idioma em Português do Brasil.
Mantenha os IDs, URLs, nomes de empresas, cargos, períodos, dados pessoais e a estrutura exata do JSON inalterados.
Retorne APENAS o JSON atualizado.

Currículo original:
${JSON.stringify(resumeData, null, 2)}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    
    const jsonStr = response.text?.trim();
    if (!jsonStr) throw new Error("Resposta vazia da IA");
    
    return JSON.parse(jsonStr) as ResumeData;
  } catch (error) {
    console.error("Erro ao otimizar com Gemini:", error);
    throw new Error("Falha ao otimizar o currículo. Tente novamente.");
  }
}
