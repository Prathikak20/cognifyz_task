const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');

dotenv.config();
const app = express();
const PORT = 3000;

// Limit to 5 requests per minute
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 5,
  message: "Too many requests. Try again in a minute."
});
app.use(limiter);

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h2>📰 News Headlines App</h2>
    <p>Click here to get news: <a href="/news">/news</a></p>
  `);
});

// News route
app.get('/news', async (req, res) => {
  try {
    const url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${process.env.NEWS_API_KEY}`;
    const response = await axios.get(url);
    const articles = response.data.articles;

    let output = `<h3>Top News (India)</h3><ul>`;
    articles.forEach(article => {
      output += `<li><a href="${article.url}" target="_blank">${article.title}</a></li>`;
    });
    output += `</ul>`;
    res.send(output);
  } catch (error) {
    res.status(500).send("Error fetching news.");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
