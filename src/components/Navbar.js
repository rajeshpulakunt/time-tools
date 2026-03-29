import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const link = (to, label) =>
    `px-3 py-1 rounded ${pathname === to ? "bg-indigo-600 text-white" : "text-gray-600"}`;

  return (
    <div className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-lg text-indigo-600">🌍 TimeTools</h1>
        <div className="flex gap-4">
          <Link to="/" className={link("/", "Age")}>Age</Link>
          <Link to="/timezone" className={link("/timezone", "Timezone")}>Timezone</Link>
        </div>
      </div>
    </div>
  );
}
