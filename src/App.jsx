// import React from "react";
// import Navbar from "./components/Navbar";
// import Home from "./components/Home";
// import RightsSection from "./components/RightsSection";
// import ChatBox from "./components/ChatBox";
// import Consulting from "./components/consulting";

// function App() {
//   return (
//     <div className="min-h-screen bg-[#fff8f9]">
//       <Navbar />
//       <Home />
//       <RightsSection />
//        <Consulting />
//       <ChatBox />
//     </div>
//   );
// }

// export default App;


import React from "react";
import Navbar from "./components/Navbar";
import AlertButton from "./components/AlertButton";
import Home from "./components/Home";
import RightsSection from "./components/RightsSection";
import ChatBox from "./components/ChatBox";
import Consulting from "./components/consulting";

function App() {
  return (
    <div className="min-h-screen bg-[#fff8f9] relative">
      {/* Navbar */}
      <Navbar />

      {/* Floating SOS Button */}
      <AlertButton />

      {/* Main Content with padding-top so navbar doesn't overlap */}
      <main className="pt-24">
        <Home />
        <RightsSection />
        <Consulting />
        <ChatBox />
      </main>
    </div>
  );
}

export default App;