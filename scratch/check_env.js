
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });

console.log('CHATBOT_GEMINI_API_KEY exists:', !!process.env.CHATBOT_GEMINI_API_KEY);
console.log('GEMINI_API_KEY exists:', !!process.env.GEMINI_API_KEY);
console.log('Model names in use: ["gemini-1.5-pro", "gemini-1.5-flash"]');
