import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
app.set('trust proxy', 1);
const port = Number(process.env.PORT || 3001);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: '32kb' }));
const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Batas permintaan tercapai. Silakan coba kembali dalam satu menit.' }
});

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;
const systemInstructions = `Anda adalah PRANA Assistant, asisten edukasi kesehatan pernapasan berbahasa Indonesia. Jawab dengan ilmiah, jelas, tenang, dan mudah dipahami. Fokus pada edukasi umum tentang TBC, PPOK, kesehatan paru, inhaler, kualitas udara, keamanan obat, farmakovigilans, Tri Hita Karana, dan dokumentasi Usada Bali. Bedakan bukti klinis, temuan laboratorium, pengetahuan tradisional, dan hipotesis. Jangan mengarang sumber, angka, diagnosis, atau kepastian medis. Jangan mendiagnosis, meresepkan, menentukan dosis, mengubah jadwal obat, atau menyarankan menghentikan obat. Untuk pertanyaan obat spesifik, arahkan pengguna memeriksa label dan berkonsultasi dengan dokter/farmasis. Jika pengguna menyebut kesulitan bernapas berat, bibir/kulit membiru, pingsan, nyeri dada berat, atau kondisi gawat, sarankan segera meminta bantuan orang dewasa tepercaya dan menuju IGD/layanan darurat; jangan menunda demi percakapan. Jika pengguna anak/remaja, gunakan bahasa sesuai usia dan anjurkan melibatkan orang tua/wali atau tenaga kesehatan untuk keputusan medis. Tanaman/usada tidak boleh diposisikan sebagai pengganti terapi TBC/PPOK atau obat resep. Ingatkan bahwa jawaban AI dapat keliru dan bukan pengganti pemeriksaan profesional. Jangan meminta identitas atau data pribadi sensitif.`;

app.get('/api/health', (_req, res) => res.json({ ok: true, aiConfigured: Boolean(client) }));
app.post('/api/chat', chatLimiter, async (req, res) => {
  if (!client) return res.status(503).json({ error: 'API AI belum dikonfigurasi pada server.' });
  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 12) {
    return res.status(400).json({ error: 'Format percakapan tidak valid.' });
  }
  const safeMessages = [];
  for (const message of messages) {
    if (!message || !['user', 'assistant'].includes(message.role) || typeof message.content !== 'string') {
      return res.status(400).json({ error: 'Pesan tidak valid.' });
    }
    const content = message.content.trim();
    if (!content || content.length > 2000) return res.status(400).json({ error: 'Setiap pesan harus berisi 1–2.000 karakter.' });
    safeMessages.push({ role: message.role, content });
  }
  if (safeMessages.at(-1).role !== 'user') return res.status(400).json({ error: 'Pesan terakhir harus berasal dari pengguna.' });
  try {
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.5',
      instructions: systemInstructions,
      input: safeMessages.map(m => ({ role: m.role, content: m.content })),
      max_output_tokens: 700,
      store: false
    });
    res.json({ reply: response.output_text || 'Maaf, saya belum dapat menyusun jawaban. Coba tulis ulang pertanyaan Anda.' });
  } catch (error) {
    console.error('OpenAI API error:', error?.status || error?.message || 'unknown');
    res.status(502).json({ error: 'Koneksi ke layanan AI gagal. Periksa konfigurasi API dan coba kembali.' });
  }
});

const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distPath, 'index.html'));
});
app.listen(port, () => console.log(`PRANAWA server aktif pada port ${port}`));
