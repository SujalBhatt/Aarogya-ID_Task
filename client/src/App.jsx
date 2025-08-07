import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AnimationSection from "./components/AnimationSection";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AnimationSection />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
