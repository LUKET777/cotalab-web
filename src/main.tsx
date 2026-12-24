import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import "./estilos.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<h1>Dashboard</h1>} />
          <Route path="carteira" element={<h1>Carteira</h1>} />
          <Route path="boletas" element={<h1>Boletas</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
