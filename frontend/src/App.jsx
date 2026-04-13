// acadian/frontend/src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import StudentDetail from "./components/StudentDetail";

function App() {
  return (
    <BrowserRouter>
      {/* Test: Tailwind box – remove this later */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/student/:studentId" element={<StudentDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;