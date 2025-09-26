import axios from "axios";

const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions"; // placeholder, check docs
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

export async function chatWithDeepSeek(message) {
  try {
    const response = await axios.post(
      DEEPSEEK_API_URL,
      {
        model: "deepseek-chat", // adjust to correct model
        messages: [{ role: "user", content: message }]
      },
      {
        headers: {
          Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("DeepSeek API error:", error.response?.data || error.message);
    return "Sorry, I had an issue connecting to the AI service.";
  }
}
