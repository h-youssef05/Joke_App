
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/api/joke", async (req, res) => {
  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await response.json();
    res.json({ joke: data.setup + " " + data.punchline });
  } catch (err) {
    res.json({ joke: "Oops! Could not fetch a joke." });
  }
});

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Jokes App</title>
        <style>
          body {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
          }
          .joke-card {
            background: #fff;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            text-align: center;
            max-width: 500px;
          }
          h1 {
            font-size: 2rem;
            margin-bottom: 15px;
          }
          p {
            font-size: 1.2rem;
            margin: 10px 0;
          }
          button {
            padding: 10px 25px;
            font-size: 1rem;
            border: none;
            border-radius: 8px;
            background: #ff6b81;
            color: white;
            cursor: pointer;
            transition: background 0.3s;
          }
          button:hover {
            background: #ff4757;
          }
        </style>
      </head>
      <body>
        <div class="joke-card">
          <h1>😂 Random Joke</h1>
          <p id="joke">Loading...</p>
          <button onclick="nextJoke()">Get Another Joke</button>
        </div>

        <script>
          async function fetchJoke() {
            const res = await fetch('/api/joke');
            const data = await res.json();
            document.getElementById('joke').innerText = data.joke;
          }
          function nextJoke() { fetchJoke(); }
          fetchJoke();
          setInterval(fetchJoke, 5000);
        </script>
      </body>
    </html>
  `);
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

