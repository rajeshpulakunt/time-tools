import { useState, useEffect } from "react";

const timezones = Intl.supportedValuesOf("timeZone");

export default function Timezone() {
  const [time, setTime] = useState("");
  const [search, setSearch] = useState("");
  const [toTZ, setToTZ] = useState("UTC");
  const [result, setResult] = useState("");
  const [live, setLive] = useState("");
  const [favorites, setFavorites] = useState([]);

  // Load favorites
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  // Auto detect timezone
  useEffect(() => {
    const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setToTZ(userTZ);
  }, []);

  // Real-time clock
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: toTZ,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(now);

      setLive(formatted);
    }, 1000);

    return () => clearInterval(interval);
  }, [toTZ]);

  // Load from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const timeParam = params.get("time");
    const tzParam = params.get("to");

    if (timeParam) setTime(timeParam);
    if (tzParam) setToTZ(tzParam);

    if (timeParam && tzParam) {
      const date = new Date(timeParam);

      const res = new Intl.DateTimeFormat("en-US", {
        timeZone: tzParam,
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);

      setResult(res);
    }
  }, []);

  const filtered = timezones.filter((tz) =>
    tz.toLowerCase().includes(search.toLowerCase())
  );

  const convert = () => {
    if (!time) return;

    const date = new Date(time);

    const res = new Intl.DateTimeFormat("en-US", {
      timeZone: toTZ,
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);

    setResult(res);

    // Update URL
    const params = new URLSearchParams({
      time,
      to: toTZ,
    });

    window.history.replaceState({}, "", `?${params}`);
  };

  const addFav = () => {
    const updated = [...new Set([...favorites, toTZ])];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const removeFav = (tz) => {
    const updated = favorites.filter((f) => f !== tz);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const copyToClipboard = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    alert("Copied ✅");
  };

  const shareLink = async () => {
    const url = window.location.href;

    try {
      await navigator.share({
        title: "Timezone Converter",
        text: "Check this time",
        url,
      });
    } catch {
      await navigator.clipboard.writeText(url);
      alert("Link copied 🔗");
    }
  };

  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">

        <h2 className="text-xl font-bold mb-2 text-center">
          ⏰ Timezone Converter
        </h2>

        <p className="text-center text-green-600 mb-3">
          Live ({toTZ}): {live}
        </p>

        <input
          type="datetime-local"
          className="w-full border p-3 rounded-lg mb-3"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <input
          placeholder="Search timezone..."
          className="w-full border p-3 rounded-lg mb-2"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          size="8"
          className="w-full border rounded-lg mb-3"
          onChange={(e) => setToTZ(e.target.value)}
        >
          {filtered.map((tz) => (
            <option key={tz}>{tz}</option>
          ))}
        </select>

        <button
          onClick={convert}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg mb-2"
        >
          Convert
        </button>

        <button
          onClick={addFav}
          className="w-full bg-gray-200 py-2 rounded-lg"
        >
          ⭐ Add Favorite
        </button>

        {result && (
          <div className="mt-4 text-center">
            <p className="font-semibold">Converted: {result}</p>

            <div className="flex justify-center gap-2 mt-2">
              <button
                onClick={copyToClipboard}
                className="bg-green-500 text-white px-4 py-2 rounded-lg"
              >
                📋 Copy
              </button>

              <button
                onClick={shareLink}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
              >
                🔗 Share
              </button>
            </div>
          </div>
        )}

        <div className="mt-4">
          <h3 className="font-bold mb-2">⭐ Favorites</h3>

          <ul className="text-sm max-h-32 overflow-y-auto">
            {favorites.map((f) => (
              <li key={f} className="flex justify-between">
                {f}
                <button onClick={() => removeFav(f)}>❌</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}