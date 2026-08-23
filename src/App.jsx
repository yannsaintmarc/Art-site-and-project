import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Bio from "./pages/Bio";
import Angels from "./pages/Angels";
import Works from "./pages/Works";
import Legal from "./pages/Legal";

import LangLayout from "./layouts/LangLayout";

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/fr" replace />} />

          <Route path=":lang" element={<LangLayout />}>
            <Route index element={<Home />} />
            <Route path="Bio" element={<Bio />} />
            <Route path="Angels" element={<Angels />} />
            <Route path="Works" element={<Works />} />
            <Route path="Legal" element={<Legal />} />
          </Route>

          {/* optionnel : fallback global */}
          <Route path="*" element={<Navigate to="/fr" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
