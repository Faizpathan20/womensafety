export default async () => {
  const apiKey = process.env.NEWSDATA_API_KEY;
  if (!apiKey) {
    console.error("NEWSDATA_API_KEY is not configured");
    return new Response("News API key is not configured", { status: 500 });
  }

  try {
    const apiUrl = new URL("https://newsdata.io/api/2/news");
    apiUrl.search = new URLSearchParams({
      apikey: apiKey,
      q_in_title: "WOMEN",
    });

    const response = await fetch(apiUrl);
    if (!response.ok) {
      return new Response("News provider request failed", { status: 502 });
    }

    const data = await response.json();
    if (!Array.isArray(data.results)) {
      console.error("NewsData.io returned an unexpected response");
      return new Response("News provider returned an invalid response", {
        status: 502,
      });
    }

    return new Response(JSON.stringify({ results: data.results }), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=300",
      },
    });
  } catch {
    console.error("NewsData.io request failed");
    return new Response("News provider is unavailable", { status: 502 });
  }
};
