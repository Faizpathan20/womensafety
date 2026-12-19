// import React from "react";

// const TalkCounselor = () => {
//   return (
//     <section className="py-16 bg-pink-50">
//       <div className="max-w-4xl mx-auto text-center px-6">

//         <h2 className="text-3xl font-bold text-pink-700 mb-6">
//           💬 Talk to a Counselor
//         </h2>

//         <p className="text-gray-600 mb-10">
//           If you feel stressed, unsafe, or emotionally disturbed,
//           you can speak with a trained counselor. Your conversation
//           will remain confidential and supportive.
//         </p>

//         <div className="grid md:grid-cols-2 gap-6">

//           {/* Counselor 1 */}
//           <div className="bg-white p-6 rounded-xl shadow">
//             <h3 className="text-xl font-semibold text-pink-600 mb-2">
//               Counselor 1
//             </h3>

//             <p className="text-gray-600 mb-4">
//               Available for emotional support and mental health guidance.
//             </p>

//             <a
//               href="tel:9876543210"
//               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             >
//               📞 Call Counselor
//             </a>
//           </div>

//           {/* Counselor 2 */}
//           <div className="bg-white p-6 rounded-xl shadow">
//             <h3 className="text-xl font-semibold text-pink-600 mb-2">
//               Counselor 2
//             </h3>

//             <p className="text-gray-600 mb-4">
//               Talk privately and get emotional support anytime.
//             </p>

//             <a
//               href="tel:9123456780"
//               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             >
//               📞 Call Counselor
//             </a>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default TalkCounselor;


// import React from "react";

// const counselors = [
//   {
//     name: "Dr. Priya Sharma",
//     role: "Clinical Psychologist",
//     phone: "7906939194",
//     whatsapp: "7906939194",
//     image: "https://randomuser.me/api/portraits/women/65.jpg",
//   },
//   {
//     name: "Dr. Neha Verma",
//     role: "Mental Health Counselor",
//     phone: "9528805668",
//     whatsapp: "9528805668",
//     image: "https://randomuser.me/api/portraits/women/45.jpg",
//   },
// ];

// const TalkCounselor = () => {
//   return (
//     <section className="py-16 bg-pink-50">
//       <div className="max-w-5xl mx-auto text-center px-6">
//         <h2 className="text-3xl font-bold text-pink-700 mb-4">
//           💬 Talk to a Counselor
//         </h2>

//         <p className="text-gray-600 mb-10">
//           Feeling stressed, unsafe, or emotionally overwhelmed?
//           Our trained counselors are here to listen and support you.
//           Your conversation will remain completely confidential.
//         </p>

//         <div className="grid md:grid-cols-2 gap-8">
//           {counselors.map((counselor, index) => (
//             <div
//               key={index}
//               className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
//             >
//               <img
//                 src={counselor.image}
//                 alt={counselor.name}
//                 className="w-24 h-24 mx-auto rounded-full mb-4"
//               />

//               <h3 className="text-xl font-semibold text-pink-600">
//                 {counselor.name}
//               </h3>

//               <p className="text-gray-600">{counselor.role}</p>

//               <p className="text-green-600 text-sm mt-2">
//                 🟢 Available to Talk
//               </p>

//               <div className="flex justify-center gap-4 mt-5">
//                 <a
//                   href={`tel:${counselor.phone}`}
//                   className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//                 >
//                   📞 Call
//                 </a>

//                 <a
//                   href={`https://wa.me/${counselor.whatsapp}`}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
//                 >
//                   💬 WhatsApp
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TalkCounselor;






import React from "react";
import { motion } from "framer-motion";

const counselors = [
  {
    name: "Dr. Priya Sharma",
    role: "Clinical Psychologist",
    phone: "7906939194",
    whatsapp: "7906939194",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Dr. Neha Verma",
    role: "Mental Health Counselor",
    phone: "9528805668",
    whatsapp: "9528805668",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

const TalkCounselor = () => {
  return (
    <section className="py-16 bg-pink-50">
      <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-pink-700 mb-4">
          💬 Talk to a Counselor
        </h2>

        <p className="text-gray-600 mb-10 text-sm sm:text-base">
          Feeling stressed, unsafe, or emotionally overwhelmed?
          Our trained counselors are here to listen and support you.
          Your conversation will remain completely confidential.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {counselors.map((counselor, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition transform hover:scale-105"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Pulsing Image */}
              <motion.img
                src={counselor.image}
                alt={counselor.name}
                className="w-24 sm:w-28 h-24 sm:h-28 mx-auto rounded-full mb-4 object-cover"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              />

              <h3 className="text-lg sm:text-xl font-semibold text-pink-600">
                {counselor.name}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base">{counselor.role}</p>

              <p className="text-green-600 text-sm mt-2">
                🟢 Available to Talk
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-5">
                <a
                  href={`tel:${counselor.phone}`}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  📞 Call
                </a>

                <a
                  href={`https://wa.me/${counselor.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                >
                  💬 WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TalkCounselor;