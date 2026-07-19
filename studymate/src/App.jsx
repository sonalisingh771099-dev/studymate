import { BrowserRouter, Routes, Route } from "react-router-dom";
;
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Timer from "./components/Timer";
import Planner from "./pages/Planner";
import History from "./pages/History";
import Analytics from "./pages/Analytics";
import Quiz from "./pages/Quiz";
import QuizSession from "./pages/QuizSession";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/timer" element={<Timer />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/history" element={<History />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/quiz-session" element={<QuizSession />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;