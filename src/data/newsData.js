export const fetchWomenSafetyNews = async () => {
  const response = await fetch("/.netlify/functions/women-safety-news");
  if (!response.ok) {
    throw new Error(`News request failed with status ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data.results)) {
    throw new Error("News service returned an invalid response");
  }

  return data.results
    .filter((article) => article.title && article.url)
    .map((article) => ({
      title: article.title,
      url: article.url,
      source: {
        name: article.source?.name || article.source_name || "News",
      },
      urlToImage: article.media?.image_url || article.image_url || null,
    }));
};
