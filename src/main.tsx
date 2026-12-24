import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./features/dashboard/Dashboard";
import { Carteira } from "./features/carteira/Carteira";
import { Boletas } from "./features/boletas/Boletas";
import "./estilos.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="carteira" element={<Carteira />} />
          <Route path="boletas" element={<Boletas />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
