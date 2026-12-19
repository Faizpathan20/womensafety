
// import React from "react";
// import rightsData from "../data/dataright";

// const RightsSection = () => (
//   <section
//     id="rights"
//     className="p-10 bg-gradient-to-b from-white to-rose-50 text-gray-800 shadow-inner"
//   >
//     <h2 className="text-3xl font-bold text-center text-rose-600 mb-10">
//       Rights of Women
//     </h2>

//     <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
//       {rightsData.map((right) => (
//         <div
//           key={right.id}
//           className="p-6 bg-white rounded-2xl shadow hover:shadow-lg border border-rose-100 transition"
//         >
//           <h3 className="text-xl font-semibold text-rose-700 mb-2">
//             {right.title}
//           </h3>

//           {/* 🔥 This preserves the new lines */}
//           <p
//             className="text-gray-700"
//             style={{ whiteSpace: "pre-line" }}
//           >
//             {right.description}
//           </p>
//         </div>
//       ))}
//     </div>
//   </section>
// );

// export default RightsSection;

import React from "react";
import { motion } from "framer-motion";
import rightsData from "../data/dataright";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

const RightsSection = () => (
  <section
    id="rights"
    className="px-4 sm:px-6 py-10 sm:py-16 bg-gradient-to-b from-white to-rose-50 text-gray-800 shadow-inner"
  >
    <h2 className="text-2xl sm:text-3xl font-bold text-center text-rose-600 mb-8 sm:mb-10">
      Rights of Women
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
      {rightsData.map((right, index) => (
        <motion.div
          key={right.id}
          className="p-5 sm:p-6 bg-white rounded-2xl shadow hover:shadow-lg border border-rose-100 transition"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: index * 0.1 }} // stagger effect
        >
          <h3 className="text-lg sm:text-xl font-semibold text-rose-700 mb-2">
            {right.title}
          </h3>

          <p
            className="text-sm sm:text-base text-gray-700"
            style={{ whiteSpace: "pre-line" }}
          >
            {right.description}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default RightsSection;

