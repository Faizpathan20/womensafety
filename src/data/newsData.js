export const fetchWomenSafetyNews = async () => {
  try {
    const res = await fetch(
      "https://saurav.tech/NewsAPI/top-headlines/category/general/in.json"
    );
    const data = await res.json();

    // ✅ Filter women & safety related articles
    const filtered = data.articles.filter((article) => {
      const text = `${article.title} ${article.description}`.toLowerCase();
      return (
        text.includes("women") ||
        text.includes("girl") ||
        text.includes("female") ||
        text.includes("crime") ||
        text.includes("safety") ||
        text.includes("harassment") ||
        text.includes("protection") ||
        text.includes("security")
      );
    });

    return filtered;
  } catch (err) {
    console.error("Failed to fetch news:", err);
    return [];
  }
};


