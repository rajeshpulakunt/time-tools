import { useState } from "react";

export default function Age() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);
  const [nextBirthday, setNextBirthday] = useState("");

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

    // 🎉 Next birthday countdown
    const next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (next < today) next.setFullYear(today.getFullYear() + 1);

    const diff = next - today;
    const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
    setNextBirthday(daysLeft);
  };

  const shareBirthday = async () => {
    const text = `🎉 My birthday is in ${nextBirthday} days!`;

    try {
      await navigator.share({ text });
    } catch {
      await navigator.clipboard.writeText(text);
      alert("Copied to share 🎉");
    }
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
          <p className="mt-4 text-center font-semibold">
            {age.years} years {age.months} months {age.days} days
          </p>
        )}

        {nextBirthday && (
          <div className="text-center mt-3">
            <p className="text-blue-600">
              🎉 {nextBirthday} days until your birthday
            </p>

            <button
              onClick={shareBirthday}
              className="mt-2 bg-green-500 text-white px-4 py-2 rounded"
            >
              🔗 Share
            </button>
          </div>
        )}
      </div>
    </div>
  );
}