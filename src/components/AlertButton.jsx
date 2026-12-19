
// import React from "react";

// const AlertButton = () => {
//   const sendSOS = () => {
//     if (!navigator.geolocation) {
//       alert("Geolocation not supported by your browser");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const lat = position.coords.latitude;
//         const lng = position.coords.longitude;

//         const locationLink = `https://maps.google.com/?q=${lat},${lng}`;
//         const message = `🚨 Emergency Alert!\nI need help. My location:\n${locationLink}`;

//         // WhatsApp emergency contact
//         const phone = "917906939194"; // change number
//         const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(
//           message
//         )}`;

//         window.open(whatsappURL, "_blank");
//       },
//       () => {
//         alert("Unable to retrieve location.");
//       }
//     );
//   };

//   return (
//     <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50">
//       <button
//         onClick={sendSOS}
//         className="
//           bg-red-600 hover:bg-red-700 
//           text-white font-bold 
//           rounded-full shadow-lg
//           animate-pulse
//           text-base sm:text-lg md:text-xl
//           px-5 py-3 sm:px-6 sm:py-3 md:px-7 md:py-4
//           w-full max-w-[140px] sm:max-w-[160px] md:max-w-[180px]
//           transition transform hover:scale-105
//         "
//       >
//         🚨 SOS
//       </button>
//     </div>
//   );
// };

// export default AlertButton;




import React, { useEffect, useState } from "react";

const AlertButton = () => {
  const [phone, setPhone] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // 🔥 Ask number on first load
  useEffect(() => {
    const savedNumber = localStorage.getItem("emergencyNumber");

    if (savedNumber) {
      setPhone(savedNumber);
    } else {
      setShowPopup(true);
    }
  }, []);

  // 🔥 Save number
  const saveNumber = () => {
    if (!phone) {
      alert("Please enter number");
      return;
    }

    if (!phone.startsWith("91") && !phone.startsWith("+91")) {
      alert("Enter valid Indian number (91XXXXXXXXXX)");
      return;
    }

    const formatted = phone.replace("+", "");
    localStorage.setItem("emergencyNumber", formatted);
    setPhone(formatted);
    setShowPopup(false);
  };

  // 🚨 SOS FUNCTION
  const sendSOS = () => {
    if (!phone) {
      alert("No emergency number set!");
      setShowPopup(true);
      return;
    }

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        const locationLink = `https://maps.google.com/?q=${lat},${lng}`;
        const message = `🚨 Emergency Alert!
I need help. My location:
${locationLink}`;

        const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
      },
      () => {
        alert("Unable to get location");
      }
    );
  };

  return (
    <>
      {/* 🚨 SOS BUTTON */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={sendSOS}
          className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-full shadow-lg animate-pulse px-5 py-3"
        >
          🚨 SOS
        </button>
      </div>

      {/* 📱 NUMBER POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm text-center">
            <h3 className="text-lg font-bold mb-3 text-red-600">
              Enter Emergency Contact
            </h3>

            <input
              type="text"
              placeholder="91XXXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-3 w-full mb-3 rounded"
            />

            <button
              onClick={saveNumber}
              className="bg-green-500 text-white px-4 py-2 rounded w-full"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AlertButton;