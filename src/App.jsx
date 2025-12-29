import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuRestaurante from "./components/MenuRestaurante";
import ConfirmarPedido from "./pages/ConfirmarPedido";
import AdminCocina from "./pages/AdminCocina";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MenuRestaurante />} />
        <Route path="/confirmar" element={<ConfirmarPedido />} />
        <Route path="/admin" element={<AdminCocina />} />
      </Routes>
    </BrowserRouter>
  );
}
