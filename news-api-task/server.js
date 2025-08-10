const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h2>📰 News Headlines App</h2>
    <p>Click here to get news: <a href="/news">/news</a></p>
  `);
});

app.get('/news', async (req, res) => {
  try {
    // Add 'country=in' to meet NewsAPI parameter requirements
    const url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${process.env.NEWS_API_KEY}`;
    const response = await axios.get(url);
    const articles = response.data.articles;

    if (!articles || articles.length === 0) {
      return res.send("<h3>No news articles found.</h3>");
    }

    let output = `<h3>Top News Headlines (India)</h3><ul>`;
    articles.forEach(article => {
      output += `<li><a href="${article.url}" target="_blank" rel="noopener noreferrer">${article.title}</a></li>`;
    });
    output += `</ul>`;

    res.send(output);
  } catch (error) {
    console.error("Error fetching news:", error.response?.data || error.message);
    res.status(500).send("Error fetching news.");
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
