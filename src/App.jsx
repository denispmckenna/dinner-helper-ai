import { useState } from "react";
import "./App.css";

function App() {
  const [ingredients, setIngredients] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function makeDinner() {
    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/.netlify/functions/recipe-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ingredients
        })
      });

      const data = await response.json();

      setResult(data.reply);
    } catch (error) {
      setResult("Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <main className="app">
      <section className="card">
        <h1>Dinner Helper AI</h1>

        <p>
          Enter ingredients and get an AI-generated dinner recipe.
        </p>

        <textarea
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="Example: chicken, rice, spinach, garlic"
        />

        <button onClick={makeDinner}>
          {loading ? "Thinking..." : "Make Dinner"}
        </button>

        {result && (
          <pre>
            {result}
          </pre>
        )}
      </section>
    </main>
  );
}

export default App;