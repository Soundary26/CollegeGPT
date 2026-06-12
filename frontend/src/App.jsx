import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Courses from "./pages/Courses";
import Placements from "./pages/Placements";
import Recruiters from "./pages/Recruiters";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/courses"
          element={<Courses />}
        />

        <Route
          path="/placements"
          element={<Placements />}
        />

        <Route
          path="/recruiters"
          element={<Recruiters />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;