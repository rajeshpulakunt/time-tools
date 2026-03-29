import { useState, useEffect } from "react";

const timezones = Intl.supportedValuesOf("timeZone");

const majorCities = [
  { name: "New York", tz: "America/New_York" },
  { name: "London", tz: "Europe/London" },
  { name: "Dubai", tz: "Asia/Dubai" },
  { name: "Mumbai", tz: "Asia/Kolkata" },
  { name: "Singapore", tz: "Asia/Singapore" },
  { name: "Tokyo", tz: "Asia/Tokyo" },
  { name: "Sydney", tz: "Australia/Sydney" },
  { name: "Los Angeles", tz: "America/Los_Angeles" },
  { name: "Berlin", tz: "Europe/Berlin" },
  { name: "Toronto", tz: "America/Toronto" }
];

export default function Timezone() {
  const [time, setTime] = useState("");
  const [search, setSearch] = useState("");
  const [toTZ, setToTZ] = useState("UTC");
  const [result, setResult] = useState("");
  const [live, setLive] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [cityTimes, setCityTimes] = useState({});
  const [meetingTime, setMeetingTime] = useState("");
  const [meetingResult, setMeetingResult] = useState("");

  // Load favorites
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  // Auto detect TZ
  useEffect(() => {
    const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setToTZ(userTZ);
  }, []);

  // Real-time selected TZ
  useEffect(() => {
    const interval = setInterval(() => {
      setLive(
        new Intl.DateTimeFormat("en-US", {
          timeZone: toTZ,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        }).format(new Date())
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [toTZ]);

  // Major cities live time
  useEffect(() => {
    const interval = setInterval(() => {
      const updated = {};
      majorCities.forEach(city => {
        updated[city.name] = new Intl.DateTimeFormat("en-US", {
          timeZone: city.tz,
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date());
      });
      setCityTimes(updated);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // URL load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("time");
    const tz = params.get("to");

    if (t) setTime(t);
    if (tz) setToTZ(tz);
  }, []);

  const filtered = timezones.filter(t =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  const convert = () => {
    const res = new Intl.DateTimeFormat("en-US", {
      timeZone: toTZ,
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(time));

    setResult(res);

    const params = new URLSearchParams({ time, to: toTZ });
    window.history.replaceState({}, "", `?${params}`);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(result);
    alert("Copied ✅");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      await navigator.share({ url });
    } catch {
      await navigator.clipboard.writeText(url);
      alert("Link copied 🔗");
    }
  };

  const addFav = () => {
    const updated = [...new Set([...favorites, toTZ])];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const removeFav = (tz) => {
    const updated = favorites.filter(f => f !== tz);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const planMeeting = () => {
    const zones = ["Asia/Kolkata", "America/New_York", "Europe/London"];

    const results = zones.map(z =>
      `${z.split("/")[1]}: ` +
      new Intl.DateTimeFormat("en-US", {
        timeZone: z,
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(meetingTime))
    );

    setMeetingResult(results.join(" | "));
  };

  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">

        <h2 className="text-center font-bold text-xl">⏰ Timezone Tool</h2>

        <p className="text-center text-green-600">Live ({toTZ}): {live}</p>

        <input type="datetime-local" onChange={(e)=>setTime(e.target.value)} className="w-full border p-2 my-2"/>

        <input placeholder="Search..." onChange={(e)=>setSearch(e.target.value)} className="w-full border p-2"/>

        <select size="6" onChange={(e)=>setToTZ(e.target.value)} className="w-full border my-2">
          {filtered.map(t => <option key={t}>{t}</option>)}
        </select>

        <button onClick={convert} className="w-full bg-indigo-600 text-white py-2">Convert</button>

        {result && (
          <div className="text-center mt-2">
            <p>{result}</p>
            <button onClick={copy}>📋</button>
            <button onClick={share}>🔗</button>
          </div>
        )}

        {/* Favorites */}
        <button onClick={addFav} className="mt-2">⭐ Add</button>

        <ul>
          {favorites.map(f => (
            <li key={f}>{f} <button onClick={()=>removeFav(f)}>❌</button></li>
          ))}
        </ul>

        {/* Cities */}
        <h3 className="mt-4 font-bold">🌍 Cities</h3>
        {majorCities.map(c => (
          <div key={c.name} className="flex justify-between">
            <span>{c.name}</span>
            <span>{cityTimes[c.name]}</span>
          </div>
        ))}

        {/* Meeting */}
        <h3 className="mt-4 font-bold">⏰ Meeting Planner</h3>
        <input type="datetime-local" onChange={(e)=>setMeetingTime(e.target.value)} className="w-full border"/>
        <button onClick={planMeeting} className="w-full bg-purple-600 text-white mt-2">Plan</button>

        {meetingResult && <p className="text-sm mt-2">{meetingResult}</p>}

      </div>
    </div>
  );
}