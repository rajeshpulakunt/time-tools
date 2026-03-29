import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Age from "./pages/Age";
import Timezone from "./pages/Timezone";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Age />} />
        <Route path="/timezone" element={<Timezone />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
