// 🔒 Clockify API key from environment
const API_KEY = process.env.CLOCKIFY_API_KEY;

if (!API_KEY) {
  console.error("❌ CLOCKIFY_API_KEY not set in environment.");
  process.exit(1);
}
export const headers = {
  "x-api-key": API_KEY,
};
