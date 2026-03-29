import { useState } from "react";

export default function Age() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!dob) return;
    const birth = new Date(dob);
    const today = new Date();
    let years = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) years--;
    setAge(years);
  };

  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">🎂 Age Calculator</h2>
        <input
          type="date"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={(e) => setDob(e.target.value)}
        />
        <button
          onClick={calculateAge}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
        >
          Calculate Age
        </button>
        {age !== null && (
          <p className="mt-4 text-center text-lg font-semibold">
            You are {age} years old
          </p>
        )}
      </div>
    </div>
  );
}
