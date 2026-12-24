import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { Entrar } from "./auth/Entrar";
import { Layout } from "./components/Layout";
import { Boletas } from "./features/boletas/Boletas";
import { Carteira } from "./features/carteira/Carteira";
import { Dashboard } from "./features/dashboard/Dashboard";
import { Historico } from "./features/historico/Historico";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/sora/latin-500.css";
import "@fontsource/sora/latin-600.css";
import "./estilos.css";

const cache = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={cache}>
      <BrowserRouter>
        <Routes>
          <Route path="/entrar" element={<Entrar />} />
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="carteira" element={<Carteira />} />
            <Route path="boletas" element={<Boletas />} />
            <Route path="historico" element={<Historico />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
