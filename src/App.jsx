import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Reg from "./Reg";
import Login from "./Login";
import Dash from "./Dash";

function App() {
  return (
  <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/register" element={<Reg />} />
  <Route path="/dashboard" element={<Dash />} />
</Routes>

  );
}

export default App;
