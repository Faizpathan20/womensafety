
// import React, { useState } from "react";

// const Consulting = () => {
//   const [showLaws, setShowLaws] = useState(false);
//   const [showSupport, setShowSupport] = useState(false);
//   const [showEmergency, setShowEmergency] = useState(false);

//   const getLocation = () => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition((position) => {
//         alert(
//           "Your Location: https://www.google.com/maps?q=" +
//             position.coords.latitude +
//             "," +
//             position.coords.longitude
//         );
//       });
//     } else {
//       alert("Geolocation is not supported by this browser.");
//     }
//   };

//   return (
//     <section id="consulting" className="py-16 bg-white px-2 sm:px-4">
//       <div className="max-w-6xl mx-auto text-center">

//         <h2 className="text-2xl sm:text-3xl font-bold text-pink-700 mb-6">
//           🩺 Women Safety Consulting
//         </h2>

//         <p className="text-gray-600 mb-10 max-w-2xl mx-auto text-sm sm:text-base">
//           Our consulting support helps women understand their rights,
//           get legal guidance, and talk to trained counselors for support.
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
//           {/* Legal Consulting */}
//           <div
//             onClick={() => {
//               setShowLaws(!showLaws);
//               setShowSupport(false);
//               setShowEmergency(false);
//             }}
//             className="bg-pink-50 p-5 sm:p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
//           >
//             <h3 className="text-lg sm:text-xl font-semibold text-pink-600 mb-2">
//               ⚖️ Legal Consulting
//             </h3>
//             <p className="text-gray-600 text-sm sm:text-base">
//               Click to see Indian women safety laws and punishments.
//             </p>
//           </div>

//           {/* Emotional Support */}
//           <div
//             onClick={() => {
//               setShowSupport(!showSupport);
//               setShowLaws(false);
//               setShowEmergency(false);
//             }}
//             className="bg-pink-50 p-5 sm:p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
//           >
//             <h3 className="text-lg sm:text-xl font-semibold text-pink-600 mb-2">
//               💬 Emotional Support
//             </h3>
//             <p className="text-gray-600 text-sm sm:text-base">
//               Click for mental health support and helplines.
//             </p>
//           </div>

//           {/* Emergency Help */}
//           <div
//             onClick={() => {
//               setShowEmergency(!showEmergency);
//               setShowLaws(false);
//               setShowSupport(false);
//             }}
//             className="bg-red-50 p-5 sm:p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
//           >
//             <h3 className="text-lg sm:text-xl font-semibold text-red-600 mb-2">
//               🚨 Emergency Help
//             </h3>
//             <p className="text-gray-600 text-sm sm:text-base">
//               Click to connect quickly with emergency support.
//             </p>
//           </div>
//         </div>

//         {/* Legal Laws Section */}
//         {showLaws && (
//           <div className="mt-8 text-left bg-pink-100 p-4 sm:p-6 rounded-lg text-sm sm:text-base">
//             <h3 className="text-xl sm:text-2xl font-bold text-pink-700 mb-4">
//               Important Women Safety Laws in India
//             </h3>
//             <ul className="space-y-2 sm:space-y-3 text-gray-700">
//               <li><b>IPC Section 376 – Rape:</b> Min 10 years imprisonment, can extend to life.</li>
//               <li><b>IPC Section 354 – Assault on Woman:</b> 1–5 years imprisonment + fine.</li>
//               <li><b>IPC Section 354A – Sexual Harassment:</b> Up to 3 years imprisonment or fine.</li>
//               <li><b>IPC Section 354B – Assault with intent to disrobe:</b> 3–7 years imprisonment + fine.</li>
//               <li><b>IPC Section 354C – Voyeurism:</b> First offence 1–3 years, second 3–7 years.</li>
//               <li><b>IPC Section 354D – Stalking:</b> First offence up to 3 years, second up to 5 years.</li>
//               <li><b>IPC Section 326A – Acid Attack:</b> Min 10 years imprisonment, may extend to life.</li>
//               <li><b>Dowry Prohibition Act (1961):</b> Min 5 years imprisonment + fine ₹15,000.</li>
//               <li><b>Domestic Violence Act (2005):</b> Protection from abuse; punishment up to 3 years.</li>
//               <li><b>IPC Section 366 – Kidnapping Woman:</b> Up to 10 years imprisonment + fine.</li>
//               <li><b>IT Act Section 67 – Cyber Harassment:</b> First offence up to 3 years, second up to 5 years.</li>
//             </ul>
//           </div>
//         )}

//         {/* Emotional Support Section */}
//         {showSupport && (
//           <div className="mt-8 text-left bg-pink-100 p-4 sm:p-6 rounded-lg text-sm sm:text-base">
//             <h3 className="text-xl sm:text-2xl font-bold text-pink-700 mb-4">
//               Emotional Support & Help
//             </h3>

//             <ul className="space-y-3">
//               <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//                 <span><b>Women Helpline:</b> 1091</span>
//                 <a href="tel:1091" className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 w-full sm:w-auto text-center">
//                   📞 Call
//                 </a>
//               </li>
//               <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//                 <span><b>National Women Helpline:</b> 181</span>
//                 <a href="tel:181" className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 w-full sm:w-auto text-center">
//                   📞 Call
//                 </a>
//               </li>
//               <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//                 <span><b>Emergency Number:</b> 112</span>
//                 <a href="tel:112" className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 w-full sm:w-auto text-center">
//                   🚨 Call
//                 </a>
//               </li>
//               <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//                 <span><b>Police:</b> 100</span>
//                 <a href="tel:100" className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 w-full sm:w-auto text-center">
//                   🚓 Call
//                 </a>
//               </li>
//             </ul>

//             <div className="mt-4 text-gray-700">
//               <p className="mb-2 font-semibold">Mental Health Tips:</p>
//               <ul className="list-disc ml-5 space-y-1">
//                 <li>Talk to someone you trust like a friend or family member.</li>
//                 <li>Practice deep breathing or meditation.</li>
//                 <li>Take short walks and relax your mind.</li>
//                 <li>Seek professional counseling if needed.</li>
//               </ul>
//               <button className="mt-4 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 w-full sm:w-auto">
//                 Talk to Counselor
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Emergency Section */}
//         {showEmergency && (
//           <div className="mt-8 text-left bg-red-100 p-4 sm:p-6 rounded-lg text-sm sm:text-base">
//             <h3 className="text-xl sm:text-2xl font-bold text-red-700 mb-4">
//               Emergency Support
//             </h3>

//             <p className="text-gray-700 mb-4">
//               If you are in danger, use the options below immediately.
//             </p>

//             <div className="flex flex-wrap gap-2 sm:gap-4">
//               <a href="tel:112" className="bg-red-600 text-white px-3 sm:px-4 py-2 rounded hover:bg-red-700 w-full sm:w-auto text-center">
//                 📞 Call 112
//               </a>
//               <a href="tel:1091" className="bg-pink-600 text-white px-3 sm:px-4 py-2 rounded hover:bg-pink-700 w-full sm:w-auto text-center">
//                 👮 Women Helpline
//               </a>
//               <a href="tel:181" className="bg-purple-600 text-white px-3 sm:px-4 py-2 rounded hover:bg-purple-700 w-full sm:w-auto text-center">
//                 ☎️ Women Helpline 181
//               </a>
//               <button onClick={getLocation} className="bg-blue-600 text-white px-3 sm:px-4 py-2 rounded hover:bg-blue-700 w-full sm:w-auto text-center">
//                 📍 Share Location
//               </button>
//               <a href="sms:?body=I need help! This is an emergency." className="bg-green-600 text-white px-3 sm:px-4 py-2 rounded hover:bg-green-700 w-full sm:w-auto text-center">
//                 📩 Send SOS Message
//               </a>
//             </div>
//           </div>
//         )}

//       </div>
//     </section>
//   );
// };

// export default Consulting;








import React, { useState } from "react";

const Consulting = () => {
  const [showLaws, setShowLaws] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        alert(
          "Your Location: https://www.google.com/maps?q=" +
            position.coords.latitude +
            "," +
            position.coords.longitude
        );
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  return (
    <section id="consulting" className="py-10 sm:py-16 bg-white px-3 sm:px-4">
      <div className="max-w-6xl mx-auto text-center break-words">

        <h2 className="text-2xl sm:text-3xl font-bold text-pink-700 mb-6">
          🩺 Women Safety Consulting
        </h2>

        <p className="text-gray-600 mb-10 max-w-2xl mx-auto text-sm sm:text-base">
          Our consulting support helps women understand their rights,
          get legal guidance, and talk to trained counselors for support.
        </p>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">

          {/* Legal Consulting */}
          <div
            onClick={() => {
              setShowLaws(!showLaws);
              setShowSupport(false);
              setShowEmergency(false);
            }}
            className="bg-pink-50 p-4 sm:p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-pink-600 mb-2">
              ⚖️ Legal Consulting
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Click to see Indian women safety laws and punishments.
            </p>
          </div>

          {/* Emotional Support */}
          <div
            onClick={() => {
              setShowSupport(!showSupport);
              setShowLaws(false);
              setShowEmergency(false);
            }}
            className="bg-pink-50 p-4 sm:p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-pink-600 mb-2">
              💬 Emotional Support
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Click for mental health support and helplines.
            </p>
          </div>

          {/* Emergency Help */}
          <div
            onClick={() => {
              setShowEmergency(!showEmergency);
              setShowLaws(false);
              setShowSupport(false);
            }}
            className="bg-red-50 p-4 sm:p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-red-600 mb-2">
              🚨 Emergency Help
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Click to connect quickly with emergency support.
            </p>
          </div>
        </div>

        {/* Legal Laws Section */}
        {showLaws && (
          <div className="mt-8 text-left bg-pink-100 p-4 sm:p-6 rounded-lg text-sm sm:text-base max-h-64 overflow-y-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-pink-700 mb-4">
              Important Women Safety Laws in India
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-700">
              <li><b>IPC Section 376 – Rape:</b> Min 10 years imprisonment, can extend to life.</li>
              <li><b>IPC Section 354 – Assault on Woman:</b> 1–5 years imprisonment + fine.</li>
              <li><b>IPC Section 354A – Sexual Harassment:</b> Up to 3 years imprisonment or fine.</li>
              <li><b>IPC Section 354B – Assault with intent to disrobe:</b> 3–7 years imprisonment + fine.</li>
              <li><b>IPC Section 354C – Voyeurism:</b> First offence 1–3 years, second 3–7 years.</li>
              <li><b>IPC Section 354D – Stalking:</b> First offence up to 3 years, second up to 5 years.</li>
              <li><b>IPC Section 326A – Acid Attack:</b> Min 10 years imprisonment, may extend to life.</li>
              <li><b>Dowry Prohibition Act (1961):</b> Min 5 years imprisonment + fine ₹15,000.</li>
              <li><b>Domestic Violence Act (2005):</b> Protection from abuse; punishment up to 3 years.</li>
              <li><b>IPC Section 366 – Kidnapping Woman:</b> Up to 10 years imprisonment + fine.</li>
              <li><b>IT Act Section 67 – Cyber Harassment:</b> First offence up to 3 years, second up to 5 years.</li>
            </ul>
          </div>
        )}

        {/* Emotional Support Section */}
        {showSupport && (
          <div className="mt-8 text-left bg-pink-100 p-4 sm:p-6 rounded-lg text-sm sm:text-base">
            <h3 className="text-xl sm:text-2xl font-bold text-pink-700 mb-4">
              Emotional Support & Help
            </h3>

            <ul className="space-y-3">
              {[
                { name: "Women Helpline", number: "1091" },
                { name: "National Women Helpline", number: "181" },
                { name: "Emergency Number", number: "112" },
                { name: "Police", number: "100" }
              ].map((item, i) => (
                <li key={i} className="flex flex-col sm:flex-row justify-between items-center gap-2">
                  <span><b>{item.name}:</b> {item.number}</span>
                  <a href={`tel:${item.number}`} className="bg-green-600 text-white px-4 py-2 rounded w-full sm:w-auto text-center text-sm sm:text-base">
                    📞 Call
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 text-gray-700">
              <p className="mb-2 font-semibold">Mental Health Tips:</p>
              <ul className="list-disc ml-5 space-y-1">
                <li>Talk to someone you trust like a friend or family member.</li>
                <li>Practice deep breathing or meditation.</li>
                <li>Take short walks and relax your mind.</li>
                <li>Seek professional counseling if needed.</li>
              </ul>

              <button className="mt-4 bg-pink-600 text-white px-4 py-2 rounded w-full sm:w-auto text-sm sm:text-base">
                Talk to Counselor
              </button>
            </div>
          </div>
        )}

        {/* Emergency Section */}
        {showEmergency && (
          <div className="mt-8 text-left bg-red-100 p-4 sm:p-6 rounded-lg text-sm sm:text-base">
            <h3 className="text-xl sm:text-2xl font-bold text-red-700 mb-4">
              Emergency Support
            </h3>

            <p className="text-gray-700 mb-4">
              If you are in danger, use the options below immediately.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4">
              <a href="tel:112" className="bg-red-600 text-white px-4 py-2 rounded w-full sm:w-auto text-center text-sm sm:text-base">
                📞 Call 112
              </a>
              <a href="tel:1091" className="bg-pink-600 text-white px-4 py-2 rounded w-full sm:w-auto text-center text-sm sm:text-base">
                👮 Women Helpline
              </a>
              <a href="tel:181" className="bg-purple-600 text-white px-4 py-2 rounded w-full sm:w-auto text-center text-sm sm:text-base">
                ☎️ Women Helpline 181
              </a>
              <button onClick={getLocation} className="bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto text-center text-sm sm:text-base">
                📍 Share Location
              </button>
              <a href="sms:?body=I need help! This is an emergency." className="bg-green-600 text-white px-4 py-2 rounded w-full sm:w-auto text-center text-sm sm:text-base">
                📩 Send SOS Message
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Consulting;