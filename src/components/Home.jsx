

// import React, { useEffect, useState } from "react";
// import { fetchWomenSafetyNews } from "../data/newsData";

// const Home = () => {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getNews = async () => {
//       setLoading(true);
//       const articles = await fetchWomenSafetyNews();
//       setNews(articles);
//       setLoading(false);
//     };

//     getNews();

//     // 🔁 Optional: auto-refresh every 5 minutes (300000 ms)
//     const interval = setInterval(getNews, 300000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section id="home" className="pt-24">
//       {/* 🩷 HERO SECTION */}
//       <div
//         className="h-[80vh] bg-cover bg-center flex items-center justify-center text-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80')",
//           backgroundSize: "cover",
//           backgroundRepeat: "no-repeat",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="bg-black/50 text-white p-10 rounded-2xl max-w-3xl shadow-lg">
//           <h1 className="text-5xl font-bold mb-4 tracking-wide">
//             Empower • Protect • Inspire
//           </h1>
//           <p className="text-lg mb-6 leading-relaxed">
//             Together, we can create a safer world for every woman.
//             Stay aware, stay connected, stay strong.
//           </p>
//           <a
//             href="#rights"
//             className="bg-pink-400 text-black px-6 py-3 rounded-full font-semibold shadow hover:bg-pink-300 transition"
//           >
//             Know Your Rights
//           </a>
//         </div>
//       </div>

//       {/* 📰 NEWS SECTION */}
//       <div className="bg-pink-50 py-10 border-t border-b border-pink-200">
//         <h2 className="text-3xl font-bold text-center text-pink-700 mb-8">
//           🔔 Latest Women Safety News
//         </h2>

//         {loading ? (
//           <p className="text-center text-gray-600">Loading news...</p>
//         ) : news.length > 0 ? (
//           <div className="flex overflow-x-auto space-x-6 px-6 pb-4 scrollbar-hide">
//             {news.slice(0, 10).map((item, index) => (
//               <a
//                 key={index}
//                 href={item.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="min-w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
//               >
//                 <img
//                   src={
//                     item.urlToImage ||
//                     "https://via.placeholder.com/300x200?text=No+Image"
//                   }
//                   alt={item.title}
//                   className="w-full h-48 object-cover rounded-t-2xl"
//                 />
//                 <div className="p-4">
//                   <h3 className="text-pink-600 font-semibold text-sm mb-1">
//                     {item.source.name}
//                   </h3>
//                   <p className="text-gray-800 font-medium line-clamp-2">
//                     {item.title}
//                   </p>
//                 </div>
//               </a>
//             ))}
//           </div>
//         ) : (
//           <p className="text-center text-gray-600">No safety news found.</p>
//         )}
//       </div>

//       {/* 🌸 ABOUT SECTION (same as before) */}
//       {/* You can keep your existing About section unchanged */}
//     </section>
//   );
// };

// export default Home;





// import React, { useEffect, useState } from "react";
// import { fetchWomenSafetyNews } from "../data/newsData";
// import TalkCounselor from "../components/TalkCounselor";   // ⭐ NEW IMPORT

// const Home = () => {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getNews = async () => {
//       setLoading(true);
//       const articles = await fetchWomenSafetyNews();
//       setNews(articles);
//       setLoading(false);
//     };

//     getNews();

//     const interval = setInterval(getNews, 300000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <>
//       <section id="home" className="pt-24">
        
//         {/* 🩷 HERO SECTION */}
//         <div
//           className="h-[80vh] bg-cover bg-center flex items-center justify-center text-center"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80')",
//             backgroundSize: "cover",
//             backgroundRepeat: "no-repeat",
//             backgroundPosition: "center",
//           }}
//         >
//           <div className="bg-black/50 text-white p-10 rounded-2xl max-w-3xl shadow-lg">
//             <h1 className="text-5xl font-bold mb-4 tracking-wide">
//               Empower • Protect • Inspire
//             </h1>

//             <p className="text-lg mb-6 leading-relaxed">
//               Together, we can create a safer world for every woman.
//               Stay aware, stay connected, stay strong.
//             </p>

//             <a
//               href="#rights"
//               className="bg-pink-400 text-black px-6 py-3 rounded-full font-semibold shadow hover:bg-pink-300 transition"
//             >
//               Know Your Rights
//             </a>
//           </div>
//         </div>

//         {/* 📰 NEWS SECTION */}
//         <div className="bg-pink-50 py-10 border-t border-b border-pink-200">
//           <h2 className="text-3xl font-bold text-center text-pink-700 mb-8">
//             🔔 Latest Women Safety News
//           </h2>

//           {loading ? (
//             <p className="text-center text-gray-600">Loading news...</p>
//           ) : news.length > 0 ? (
//             <div className="flex overflow-x-auto space-x-6 px-6 pb-4 scrollbar-hide">
//               {news.slice(0, 10).map((item, index) => (
//                 <a
//                   key={index}
//                   href={item.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="min-w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
//                 >
//                   <img
//                     src={
//                       item.urlToImage ||
//                       "https://via.placeholder.com/300x200?text=No+Image"
//                     }
//                     alt={item.title}
//                     className="w-full h-48 object-cover rounded-t-2xl"
//                   />

//                   <div className="p-4">
//                     <h3 className="text-pink-600 font-semibold text-sm mb-1">
//                       {item.source.name}
//                     </h3>

//                     <p className="text-gray-800 font-medium line-clamp-2">
//                       {item.title}
//                     </p>
//                   </div>
//                 </a>
//               ))}
//             </div>
//           ) : (
//             <p className="text-center text-gray-600">No safety news found.</p>
//           )}
//         </div>

//       </section>

//       {/* ⭐ TALK TO COUNSELOR SECTION */}
//       <section id="counselor">
//         <TalkCounselor />
//       </section>

//     </>
//   );
// };

// export default Home;



// import React, { useEffect, useState } from "react";
// import { fetchWomenSafetyNews } from "../data/newsData";
// import TalkCounselor from "../components/TalkCounselor";
// import SafeTravel from "../components/SafeTravel";

// const Home = () => {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getNews = async () => {
//       setLoading(true);
//       const articles = await fetchWomenSafetyNews();
//       setNews(articles);
//       setLoading(false);
//     };

//     getNews();

//     const interval = setInterval(getNews, 300000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <>
//       {/* 🩷 HERO SECTION */}
//       <section id="home" className="pt-24">
//         <div
//           className="h-[70vh] sm:h-[80vh] bg-cover bg-center flex items-center justify-center text-center px-4 sm:px-6"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80')",
//           }}
//         >
//           <div className="bg-black/50 text-white p-6 sm:p-10 rounded-2xl max-w-3xl shadow-lg">
//             <h1 className="text-3xl sm:text-5xl font-bold mb-4 tracking-wide">
//               Empower • Protect • Inspire
//             </h1>

//             <p className="text-sm sm:text-lg mb-6 leading-relaxed">
//               Together, we can create a safer world for every woman.
//               Stay aware, stay connected, stay strong.
//             </p>

//             <a
//               href="#rights"
//               className="bg-pink-400 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold shadow hover:bg-pink-300 transition text-sm sm:text-base inline-block"
//             >
//               Know Your Rights
//             </a>
//           </div>
//         </div>

//         {/* 📰 NEWS SECTION */}
//         <div className="bg-pink-50 py-8 sm:py-10 border-t border-b border-pink-200">
//           <h2 className="text-2xl sm:text-3xl font-bold text-center text-pink-700 mb-6 sm:mb-8">
//             🔔 Latest Women Safety News
//           </h2>

//           {loading ? (
//             <p className="text-center text-gray-600">Loading news...</p>
//           ) : news.length > 0 ? (
//             <div className="flex overflow-x-auto space-x-4 sm:space-x-6 px-4 sm:px-6 pb-4 scrollbar-hide">
//               {news.slice(0, 10).map((item, index) => (
//                 <a
//                   key={index}
//                   href={item.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="min-w-[260px] sm:min-w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 flex-shrink-0"
//                 >
//                   <img
//                     src={
//                       item.urlToImage ||
//                       "https://via.placeholder.com/300x200?text=No+Image"
//                     }
//                     alt={item.title}
//                     className="w-full h-40 sm:h-48 object-cover rounded-t-2xl"
//                   />

//                   <div className="p-3 sm:p-4">
//                     <h3 className="text-pink-600 font-semibold text-xs sm:text-sm mb-1 line-clamp-1">
//                       {item.source.name}
//                     </h3>

//                     <p className="text-gray-800 font-medium text-sm sm:text-base line-clamp-2">
//                       {item.title}
//                     </p>
//                   </div>
//                 </a>
//               ))}
//             </div>
//           ) : (
//             <p className="text-center text-gray-600">No safety news found.</p>
//           )}
//         </div>
//       </section>

//       {/* ⭐ TALK TO COUNSELOR SECTION */}
//       <section id="counselor" className="px-2 sm:px-6">
//         <TalkCounselor />
//       </section>

//       {/* ⭐ TALK TO COUNSELOR SECTION */}
// <section id="counselor" className="px-2 sm:px-6">
//   <TalkCounselor />
// </section>

// {/* 🚨 SAFE TRAVEL SECTION */}
// <section id="safe-travel" className="bg-pink-50 py-10 px-4 sm:px-6">
//   <h2 className="text-2xl sm:text-3xl font-bold text-center text-pink-700 mb-6">
//     🚨 Safe Travel Tracking
//   </h2>

//   <p className="text-center text-gray-600 mb-6 max-w-xl mx-auto">
//     Start tracking your journey. If you stop for 15 minutes during travel,
//     an alert message with your live location will be sent automatically
//     to your emergency contact.
//   </p>

//   <div className="flex justify-center">
//     <SafeTravel />
//   </div>
// </section>
//     </>
//   );
// };

// export default Home;




// import React, { useEffect, useState } from "react";
// import { fetchWomenSafetyNews } from "../data/newsData";
// import TalkCounselor from "../components/TalkCounselor";
// import SafeTravel from "../components/SafeTravel";

// const Home = () => {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getNews = async () => {
//       setLoading(true);
//       const articles = await fetchWomenSafetyNews();
//       setNews(articles);
//       setLoading(false);
//     };

//     getNews();
//     const interval = setInterval(getNews, 300000); // refresh every 5 min
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <>
//       {/* HERO SECTION */}
//       <section id="home" className="pt-24">
//         <div
//           className="h-[70vh] sm:h-[80vh] bg-cover bg-center flex items-center justify-center text-center px-4 sm:px-6"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80')",
//           }}
//         >
//           <div className="bg-black/50 text-white p-6 sm:p-10 rounded-2xl max-w-3xl shadow-lg">
//             <h1 className="text-3xl sm:text-5xl font-bold mb-4 tracking-wide">
//               Empower • Protect • Inspire
//             </h1>

//             <p className="text-sm sm:text-lg mb-6 leading-relaxed">
//               Together, we can create a safer world for every woman.
//               Stay aware, stay connected, stay strong.
//             </p>

//             <a
//               href="#rights"
//               className="bg-pink-400 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold shadow hover:bg-pink-300 transition text-sm sm:text-base inline-block"
//             >
//               Know Your Rights
//             </a>
//           </div>
//         </div>

//         {/* NEWS SECTION */}
//         <div className="bg-pink-50 py-8 sm:py-10 border-t border-b border-pink-200">
//           <h2 className="text-2xl sm:text-3xl font-bold text-center text-pink-700 mb-6 sm:mb-8">
//             🔔 Latest Women Safety News
//           </h2>

//           {loading ? (
//             <p className="text-center text-gray-600">Loading news...</p>
//           ) : news.length > 0 ? (
//             <div className="flex overflow-x-auto space-x-4 sm:space-x-6 px-4 sm:px-6 pb-4 scrollbar-hide">
//               {news.slice(0, 10).map((item, index) => (
//                 <a
//                   key={index}
//                   href={item.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="min-w-[260px] sm:min-w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 flex-shrink-0"
//                 >
//                   <img
//                     src={
//                       item.urlToImage ||
//                       "https://via.placeholder.com/300x200?text=No+Image"
//                     }
//                     alt={item.title}
//                     className="w-full h-40 sm:h-48 object-cover rounded-t-2xl"
//                   />

//                   <div className="p-3 sm:p-4">
//                     <h3 className="text-pink-600 font-semibold text-xs sm:text-sm mb-1 line-clamp-1">
//                       {item.source.name}
//                     </h3>

//                     <p className="text-gray-800 font-medium text-sm sm:text-base line-clamp-2">
//                       {item.title}
//                     </p>
//                   </div>
//                 </a>
//               ))}
//             </div>
//           ) : (
//             <p className="text-center text-gray-600">No safety news found.</p>
//           )}
//         </div>
//       </section>

//       {/* TALK TO COUNSELOR */}
//       <section id="counselor" className="px-2 sm:px-6">
//         <TalkCounselor />
//       </section>

//       {/* SAFE TRAVEL */}
//       <section id="safe-travel" className="bg-pink-50 py-10 px-4 sm:px-6">
//         <h2 className="text-2xl sm:text-3xl font-bold text-center text-pink-700 mb-6">
//           🚨 Safe Travel Tracking
//         </h2>

//         <p className="text-center text-gray-600 mb-6 max-w-xl mx-auto">
//           Start tracking your journey. If you stop for 15 minutes during travel,
//           an alert message with your live location will be sent automatically
//           to your emergency contact.
//         </p>

//         <div className="flex justify-center">
//           <SafeTravel />
//         </div>
//       </section>
//     </>
//   );
// };

// export default Home;




import React, { useEffect, useState } from "react";
import { fetchWomenSafetyNews } from "../data/newsData";
import TalkCounselor from "../components/TalkCounselor";
import SafeTravel from "../components/SafeTravel";
import ErrorBoundary from "../components/ErrorBoundary";

const Home = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsError, setNewsError] = useState(false);

  useEffect(() => {
    const getNews = async () => {
      setLoading(true);
      setNewsError(false);
      try {
        const articles = await fetchWomenSafetyNews();
        setNews(articles);
      } catch (error) {
        console.error("Failed to fetch women safety news:", error);
        setNewsError(true);
      } finally {
        setLoading(false);
      }
    };

    getNews();
    const interval = setInterval(getNews, 300000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section id="home" className="pt-24">
        <div
          className="h-[70vh] sm:h-[80vh] bg-cover bg-center flex items-center justify-center text-center px-4 sm:px-6"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80')",
          }}
        >
          <div className="bg-black/50 text-white p-6 sm:p-10 rounded-2xl max-w-3xl shadow-lg">
            <h1 className="text-3xl sm:text-5xl font-bold mb-4 tracking-wide">
              Empower • Protect • Inspire
            </h1>
            <p className="text-sm sm:text-lg mb-6 leading-relaxed">
              Together, we can create a safer world for every woman.
              Stay aware, stay connected, stay strong.
            </p>
            <a
              href="#rights"
              className="bg-pink-400 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold shadow hover:bg-pink-300 transition text-sm sm:text-base inline-block"
            >
              Know Your Rights
            </a>
          </div>
        </div>

        <div className="bg-pink-50 py-8 sm:py-10 border-t border-b border-pink-200">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-pink-700 mb-6 sm:mb-8">
            🔔 Latest Women Safety News
          </h2>
          {loading ? (
            <p className="text-center text-gray-600">Loading news...</p>
          ) : newsError ? (
            <p className="text-center text-gray-600">
              News is temporarily unavailable. Please try again later.
            </p>
          ) : news.length > 0 ? (
            <>
              <p className="text-center text-sm text-gray-500 mb-3">
                Scroll sideways or swipe to see more news →
              </p>
              <div
                tabIndex={0}
                aria-label="Scrollable women safety news"
                className="flex flex-nowrap snap-x snap-mandatory overflow-x-auto overscroll-x-contain gap-4 sm:gap-6 px-4 sm:px-6 pb-6 touch-pan-x focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-600"
              >
                {news.slice(0, 10).map((item, index) => (
                  <a
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-[260px] sm:min-w-[300px] snap-start bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 flex-shrink-0"
                  >
                    <img
                      src={
                        item.urlToImage ||
                        "/images/safety_awareness.jpg"
                      }
                      alt={item.title}
                      className="w-full h-40 sm:h-48 object-cover rounded-t-2xl"
                    />
                    <div className="p-3 sm:p-4">
                      <h3 className="text-pink-600 font-semibold text-xs sm:text-sm mb-1 line-clamp-1">
                        {item.source.name}
                      </h3>
                      <p className="text-gray-800 font-medium text-sm sm:text-base line-clamp-2">
                        {item.title}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </>
          ) : (
            <p className="text-center text-gray-600">No safety news found.</p>
          )}
        </div>
      </section>

      <section id="counselor" className="px-2 sm:px-6">
        <TalkCounselor />
      </section>

      <section id="safe-travel" className="bg-pink-50 py-10 px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-pink-700 mb-6">
          🚨 Safe Travel Tracking
        </h2>
        <p className="text-center text-gray-600 mb-6 max-w-xl mx-auto">
          Start tracking your journey. If you stop for 15 minutes during travel,
          an alert message with your live location will be sent automatically
          to your emergency contact.
        </p>
        <div className="flex justify-center">
          <ErrorBoundary>
            <SafeTravel />
          </ErrorBoundary>
        </div>
      </section>
    </>
  );
};

export default Home;