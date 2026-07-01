import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Landing from "./pages/Landing.jsx";
import PreferenceForm from "./pages/PreferenceForm.jsx";
import Recommendations from "./pages/Recommendations.jsx";
import Browse from "./pages/Browse.jsx";
import CarDetail from "./pages/CarDetail.jsx";
import Compare from "./pages/Compare.jsx";
import Shortlist from "./pages/Shortlist.jsx";
import Chat from "./pages/Chat.jsx";
import SearchHistory from "./pages/SearchHistory.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/find" element={<PreferenceForm />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/cars/:id" element={<CarDetail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/shortlist" element={<Shortlist />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/history" element={<SearchHistory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
