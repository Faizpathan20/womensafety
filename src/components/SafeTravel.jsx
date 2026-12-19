
import React, { useEffect, useState, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const SafeTravel = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null); // ✅ prevent re-creation

  const [userMarker, setUserMarker] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [showSafePopup, setShowSafePopup] = useState(false);

  const [phone, setPhone] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const [currentLocation, setCurrentLocation] = useState([28.9845, 77.7064]);

  const stopTimer = useRef(null);

  // -------------------------
  // LOAD NUMBER
  useEffect(() => {
    const saved = localStorage.getItem("emergencyNumber");
    if (saved) {
      setPhone(saved);
    } else {
      setShowPopup(true);
    }
  }, []);

  // -------------------------
  // SAVE NUMBER
  const saveNumber = () => {
    if (!phone) return alert("Enter number");

    const formatted = phone.replace("+", "");
    localStorage.setItem("emergencyNumber", formatted);
    setPhone(formatted);
    setShowPopup(false);
  };

  // -------------------------
  // MAP INIT (SAFE)
  useEffect(() => {
    if (!mapInstance.current && mapRef.current) {
      try {
        const map = L.map(mapRef.current).setView(currentLocation, 15);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

        const marker = L.marker(currentLocation).addTo(map);

        mapInstance.current = map;
        setUserMarker(marker);
      } catch (err) {
        console.error("Map init error:", err);
      }
    }
  }, []);

  // -------------------------
  // TRACKING (SAFE)
  useEffect(() => {
    if (!tracking || !mapInstance.current || !userMarker) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const newPos = [latitude, longitude];

        setCurrentLocation(newPos);

        try {
          userMarker.setLatLng(newPos);
          mapInstance.current.panTo(newPos);
        } catch (err) {
          console.error("Marker update error:", err);
        }

        // 🚨 simple alert after 2 min
        if (!stopTimer.current) {
          stopTimer.current = setTimeout(() => {
            setShowSafePopup(true);

            if (phone) {
              const msg = `🚨 Emergency!
📍 https://maps.google.com?q=${latitude},${longitude}`;

              window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
            }

            stopTimer.current = null;
          }, 2 * 60 * 1000);
        }
      },
      (err) => console.error("Geo error:", err),
      { enableHighAccuracy: true }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
      clearTimeout(stopTimer.current);
      stopTimer.current = null;
    };
  }, [tracking, userMarker, phone]);

  // -------------------------
  // ACTIONS
  const sendWhatsApp = () => {
    if (!phone) return setShowPopup(true);

    const [lat, lng] = currentLocation;

    const msg = `🚨 Emergency!
📍 https://maps.google.com?q=${lat},${lng}`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
  };

  const makeCall = () => {
    if (!phone) return setShowPopup(true);
    window.location.href = `tel:${phone}`;
  };

  // -------------------------
  return (
    <>
      <div className="bg-white p-6 rounded-2xl shadow-md max-w-xl mx-auto">

        <h2 className="text-xl font-bold text-pink-600 text-center mb-4">
          🚨 Smart Travel Safety
        </h2>

        {!tracking ? (
          <button onClick={() => setTracking(true)} className="bg-green-500 text-white w-full p-2 rounded mb-2">
            Start Journey
          </button>
        ) : (
          <button onClick={() => setTracking(false)} className="bg-red-500 text-white w-full p-2 rounded mb-2">
            Stop Journey
          </button>
        )}

        <button onClick={sendWhatsApp} className="bg-green-600 text-white w-full p-2 rounded mb-2">
          📲 WhatsApp
        </button>

        <button onClick={makeCall} className="bg-yellow-500 text-white w-full p-2 rounded mb-2">
          📞 Call
        </button>

        <div ref={mapRef} style={{ height: "400px" }} className="rounded mt-4" />

        {showSafePopup && (
          <div className="mt-4 p-4 bg-yellow-100 text-center rounded">
            <p>Are you safe?</p>
            <button onClick={() => setShowSafePopup(false)} className="bg-green-500 text-white px-4 py-2 mt-2 rounded">
              Yes
            </button>
          </div>
        )}
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl text-center w-80">
            <h3 className="font-bold mb-3 text-red-600">Enter Emergency Number</h3>

            <input
              type="text"
              placeholder="91XXXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 w-full mb-3 rounded"
            />

            <button onClick={saveNumber} className="bg-green-500 text-white px-4 py-2 rounded w-full">
              Save
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SafeTravel;