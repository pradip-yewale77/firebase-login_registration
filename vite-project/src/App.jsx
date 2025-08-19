import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import RegisterPage from "./pages/Register";
import LoginPage from "./pages/Login";
// css
import "bootstrap/dist/css/bootstrap.min.css";



function App() {
  return (
    <>
   
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

      </Routes>
    </>
  );
}

export default App;
