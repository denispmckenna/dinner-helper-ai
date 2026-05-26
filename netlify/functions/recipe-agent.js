export async function handler(event) {
  try {
    const { ingredients } = JSON.parse(event.body || "{}");

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        input: `Suggest a simple dinner recipe using: ${ingredients}`
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          reply: `OpenAI error: ${data.error?.message || "Unknown error"}`
        })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        reply: data.output?.[0]?.content?.[0]?.text || "No recipe returned."
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        reply: `Function error: ${error.message}`
      })
    };
  }
}