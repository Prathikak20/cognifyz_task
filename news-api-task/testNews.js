const axios = require('axios');
require('dotenv').config();

(async () => {
  try {
    const url = `https://newsapi.org/v2/top-headlines?apiKey=${process.env.NEWS_API_KEY}`;
    const response = await axios.get(url);

    console.log("Status:", response.status);
    console.log("Number of articles:", response.data.articles.length);
    console.log("First article title:", response.data.articles[0]?.title || "No articles");
  } catch (error) {
    console.error("API error:", error.response?.data || error.message);
  }
})();
