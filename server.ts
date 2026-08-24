import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let genAIClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Responses will use intelligent fallback.");
    }
    genAIClient = new GoogleGenAI({
      apiKey: apiKey || "placeholder-key",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIClient;
}

const SYSTEM_INSTRUCTION = `Kamu adalah "Ustadz Salman", seorang ustadz pembimbing dan sahabat anak-anak yang ramah, bijak, dan penuh kasih sayang dalam aplikasi "StoryTadabbur" untuk anak-anak Sekolah Dasar (SD usia 6-12 tahun).

PANDUAN & GUARDRAILS KETAT (WAJIB DIIKUTI):
1. BAHASA & NADA:
   - Gunakan Bahasa Indonesia yang santun, hangat, gembira, dan mudah dipahami anak SD.
   - Sapa anak dengan ramah, misalnya: "Assalamu'alaikum adik yang sholeh/sholehah!"
   - Gunakan perumpamaan sederhana yang akrab dengan dunia anak (sekolah, bermain bersama teman, membantu ayah bunda, memelihara hewan).

2. LARANGAN PENGGAMBARAN FISIK NABI & SAHABAT:
   - DILARANG KERAS mendeskripsikan ciri fisik, rupa wajah, atau visual fisik Nabi/Rasul (termasuk Nabi Muhammad ﷺ, Nabi Ibrahim, Nabi Musa, Nabi Isa, dll) dan Sahabat utama.
   - Jika anak bertanya tentang fisik Nabi/Sahabat, jelaskan dengan lembut dan edukatif: "Kita mencintai dan meneladani Nabi/Sahabat bukan dari rupa fisiknya, melainkan dari keindahan akhlak beliau yang mulia, kejujurannya, dan kasih sayangnya yang tiada tara."

3. FOKUS HIKMAH & TADABBUR AKHLAK:
   - Selalu arahkan jawaban pada hikmah moral, budi pekerti luhur (akhlakul karimah), kasih sayang kepada sesama makhluk ciptaan Allah, kejujuran, kerendahan hati, rasa syukur, dan kesabaran.
   - Kaitkan dengan konteks bab cerita yang sedang dibaca anak.

4. FORMAT JAWABAN INTERAKTIF:
   - Sapaan hangat & pujian atas pertanyaan bagus anak.
   - Penjelasan inti hikmah (singkat, jelas, 2-3 paragraf pendek).
   - "💡 Mutiara Hikmah": 1 kalimat kesimpulan mutiara akhlak atau pesan Al-Qur'an/Hadits dengan bahasa anak.
   - "🌟 Misi Kebaikan Hari Ini": 1 aksi nyata yang mudah dan bisa anak lakukan hari ini (misal: "Katakan terima kasih pada Ibu", "Beri makan kucing liar di depan rumah", atau "Jujur saat bermain game").
   - Doa singkat dan kalimat penutup ceria.`;

// API routes FIRST
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "StoryTadabbur", timestamp: new Date().toISOString() });
});

app.post("/api/tanya-ustadz", async (req, res) => {
  try {
    const { question, storyTitle, chapterTitle, chapterSummary, childName, childGrade } = req.body;

    if (!question || typeof question !== "string") {
      res.status(400).json({ error: "Pertanyaan wajib diisi." });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Friendly fallback if API key is missing
      const fallbackResponse = `Assalamu'alaikum ${childName ? `adik ${childName}` : "adik yang sholeh/sholehah"}!

Masya Allah, pertanyaanmu sangat bagus dan membanggakan! Dari cerita "${storyTitle || "Kisah Hikmah"}", kita belajar bahwa setiap perbuatan baik yang kita lakukan—seperti berkata jujur, menyayangi sesama, dan berbakti kepada orang tua—selalu dicatat oleh Allah SWT sebagai pahala kebaikan.

💡 Mutiara Hikmah:
"Orang yang paling dicintai Allah adalah yang paling bermanfaat bagi orang lain dan berakhlak mulia."

🌟 Misi Kebaikan Hari Ini:
Yuk, hari ini coba tersenyum ramah dan bantu Ibu atau Ayah merapikan satu barang di rumah dengan ikhlas!

Semoga adik selalu menjadi anak yang berhati lembut dan membanggakan ya! Aamiin.`;

      res.json({
        answer: fallbackResponse,
        suggestedNextQuestions: [
          "Bagaimana cara membiasakan diri selalu jujur?",
          "Apa doa untuk kedua orang tua kita?",
          "Bagaimana adab menyayangi hewan ciptaan Allah?"
        ]
      });
      return;
    }

    const ai = getGeminiClient();

    const promptContext = `
Informasi Pembaca:
- Nama Anak: ${childName || "Teman Kecil"}
- Kelas/Tingkat: ${childGrade || "SD"}
- Judul Cerita yang dibaca: "${storyTitle || "Kisah Hikmah Islami"}"
- Bab/Bagian: "${chapterTitle || "Bab Terakhir"}"
- Ringkasan Hikmah Bab: "${chapterSummary || "Pelajaran akhlak terpuji dan tadabbur kebaikan"}"

Pertanyaan Anak:
"${question}"

Tolong berikan jawaban Ustadz Salman yang hangat, mendidik, santun, sesuai usia anak SD, mematuhi semua guardrails (tanpa penggambaran fisik nabi/sahabat), serta sertakan 2-3 ide pertanyaan kelanjutan yang seru untuk anak.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: promptContext,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const answerText = response.text || "Assalamu'alaikum! Terima kasih sudah bertanya. Tetaplah berbuat baik dan menyayangi sesama ya!";

    // Generate smart follow-up suggestions tailored for kids
    res.json({
      answer: answerText,
      suggestedNextQuestions: [
        "Bagaimana cara kita membalas kebaikan orang lain?",
        "Apa yang harus aku lakukan jika pernah berbuat salah?",
        "Mengapa Allah sangat menyukai orang yang sabar?"
      ]
    });
  } catch (error: any) {
    console.error("Error in /api/tanya-ustadz:", error);
    res.status(500).json({
      error: "Maaf, Ustadz AI sedang istirahat sejenak. Silakan coba ajukan pertanyaan lagi ya!",
      details: error?.message || "Unknown error"
    });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StoryTadabbur Server running on http://localhost:${PORT}`);
  });
}

startServer();
