import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ChatPage from "./pages/Chat";
import HomePage from "./pages/Home";
import ProfilePage from "./pages/Profile";
import ScholarshipsPage from "./pages/Scholarships";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/scholarships" element={<ScholarshipsPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
    </div>
  );
}
