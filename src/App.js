import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Header from "./components/site/Header";
import Footer from "./components/site/Footer";
import Home from "./pages/Home";
import Coaches from "./pages/Coaches";
import AbilityLevels from "./pages/AbilityLevels";
import VideoSubmission from "./pages/VideoSubmission";
import { CampsList, CampDetail } from "./pages/Camps";
import Registration from "./pages/Registration";
import Contact from "./pages/Contact";
import PaymentSuccess from "./pages/PaymentSuccess";

function App() {
  return (
    <div className="App grain">
      <BrowserRouter>
        <Header />
        <main className="min-h-screen relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/coaches" element={<Coaches />} />
            <Route path="/camps" element={<CampsList />} />
            <Route path="/camps/:id" element={<CampDetail />} />
            <Route path="/ability-levels" element={<AbilityLevels />} />
            <Route path="/video-submission" element={<VideoSubmission />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
          </Routes>
        </main>
        <Footer />
        <Toaster richColors position="top-right" theme="dark" />
      </BrowserRouter>
    </div>
  );
}

export default App;
