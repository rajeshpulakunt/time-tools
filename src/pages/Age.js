import { useState } from "react";

export default function Age() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!dob) return;

    const birth = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();
      days += lastMonth;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
  };

  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">
          🎂 Age Calculator
        </h2>

        <input
          type="date"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={(e) => setDob(e.target.value)}
        />

        <button
          onClick={calculateAge}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg"
        >
          Calculate Age
        </button>

        {age && (
          <p className="mt-4 text-center text-lg font-semibold">
            {age.years} years {age.months} months {age.days} days
          </p>
        )}
      </div>
    </div>
  );
}