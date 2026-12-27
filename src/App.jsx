import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Bio from "./pages/Bio";
import Angels from "./pages/Angels";
import Ruines from "./pages/Ruines";
import Pythie from "./pages/Pyhie";
import Archives from "./pages/Archives";
import CV from "./pages/CV";
import Ecorces from "./pages/Ecorces";
import IlesBienheureuses from "./pages/IlesBienheureuses";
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
            <Route path="Ruines" element={<Ruines />} />
            <Route path="Pythie" element={<Pythie />} />
            <Route path="Ecorces" element={<Ecorces />} />
            <Route path="IlesBienheureuses" element={<IlesBienheureuses />} />
            <Route path="Archives" element={<Archives />} />
            <Route path="CV" element={<CV />} />
            <Route path="Legal" element={<Legal />} />

            {/* Ancienne adresse conservée */}
            <Route
              path="Works"
              element={<Navigate to="../Archives" replace />}
            />
          </Route>

          <Route path="*" element={<Navigate to="/fr" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}