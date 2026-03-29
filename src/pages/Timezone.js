import { useState, useEffect } from "react";

const timezones = Intl.supportedValuesOf("timeZone");

export default function Timezone() {
  const [time, setTime] = useState("");
  const [search, setSearch] = useState("");
  const [fromTZ, setFromTZ] = useState("UTC");
  const [toTZ, setToTZ] = useState("Asia/Kolkata");
  const [live, setLive] = useState("");
  const [result, setResult] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  useEffect(() => {
    const i = setInterval(() => {
      const now = new Date();
      const t = new Intl.DateTimeFormat("en-US", {
        timeZone: toTZ,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(now);
      setLive(t);
    }, 1000);
    return () => clearInterval(i);
  }, [toTZ]);

  const filtered = timezones.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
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

  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">⏰ Timezone Converter</h2>

        <p className="text-center text-green-600 mb-2">Live ({toTZ}): {live}</p>

        <input
          type="datetime-local"
          className="w-full border p-3 rounded-lg mb-3"
          onChange={(e) => setTime(e.target.value)}
        />

        <input
          placeholder="Search timezone..."
          className="w-full border p-3 rounded-lg mb-2"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-2 mb-2">
          <select
            className="border p-2 rounded-lg"
            onChange={(e) => setFromTZ(e.target.value)}
          >
            {filtered.slice(0, 100).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <select
            className="border p-2 rounded-lg"
            onChange={(e) => setToTZ(e.target.value)}
          >
            {filtered.slice(0, 100).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <button
          onClick={convert}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg mb-2"
        >
          Convert Time
        </button>

        <button
          onClick={addFav}
          className="w-full bg-gray-200 py-2 rounded-lg"
        >
          ⭐ Add Favorite
        </button>

        {result && (
          <p className="mt-4 text-center font-semibold">
            Converted: {result}
          </p>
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
