import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// 🔒 Clockify API key from environment
const API_KEY = process.env.CLOCKIFY_API_KEY;

if (!API_KEY) {
  console.error("❌ CLOCKIFY_API_KEY not set in environment.");
  console.error("📝 To set it, run one of these commands:");
  console.error("   export CLOCKIFY_API_KEY='your_api_key_here'");
  console.error("   CLOCKIFY_API_KEY='your_api_key_here' npm start");
  console.error("📖 Get your API key from: https://clockify.me/user/settings");
  process.exit(1);
}

export const headers = {
  "x-api-key": API_KEY,
};
