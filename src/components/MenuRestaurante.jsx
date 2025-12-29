import { Phone, MapPin, Facebook, Check } from "lucide-react";
import { menu } from "../data/menu";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ===============================
   GUARDAR PRODUCTO
================================ */
function guardarProducto(producto) {
  const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

  pedidos.push({
    ...producto,
    estado: "En espera",
    fecha: new Date().toISOString(),
  });

  localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

/* ===============================
   COMPONENTE PRINCIPAL
================================ */
export default function MenuRestaurante() {
  const navigate = useNavigate();

  const [agregado, setAgregado] = useState(null);
  const [barraAbierta, setBarraAbierta] = useState(false);

  const handleAgregar = (item) => {
    guardarProducto(item);
    setAgregado(item.nombre);

    setTimeout(() => {
      setAgregado(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-28">

      {/* ================= HEADER ================= */}
      <header className="bg-green-800 text-white">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-center tracking-wide">
            MENY&apos;S FOOD TRUCK
          </h1>
          <p className="text-center text-sm mt-2 opacity-90">
            Hamburguesas • Tacos • Fritos • Bebidas
          </p>
        </div>
      </header>

      {/* ================= INFO BAR ================= */}
      <div className="bg-green-700 text-white text-sm">
        <div className="max-w-5xl mx-auto px-4 py-2 flex flex-col md:flex-row md:justify-between gap-2">
          <span>🕒 Lunes a Domingo: 11:00 am – 12:00 am</span>
          <span>🚚 Servicio a domicilio disponible</span>
        </div>
      </div>

      {/* ================= MENÚ ================= */}
      <main className="max-w-5xl mx-auto px-4 mt-8 space-y-10">
        {menu.map((categoria, index) => (
          <section
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* CATEGORÍA */}
            <div className="bg-green-700 px-5 py-3">
              <h2 className="text-white text-xl font-bold uppercase tracking-wide">
                {categoria.categoria}
              </h2>
            </div>

            {/* PLATILLOS */}
            <ul className="divide-y">
              {categoria.items.map((item, i) => (
                <li
                  key={i}
                  onClick={() => handleAgregar(item)}
                  className="
                    flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3
                    px-5 py-4
                    cursor-pointer
                    transition
                    hover:bg-green-50
                    active:bg-green-100
                  "
                >
                  <div>
                    <p className="font-semibold text-gray-800 text-lg">
                      {item.nombre}
                    </p>
                    {item.descripcion && (
                      <p className="text-sm text-gray-500">
                        {item.descripcion}
                      </p>
                    )}
                    <p className="text-xs text-gray-400 italic">
                      Toca para agregar
                    </p>
                  </div>

                  <span className="text-lg font-bold text-green-700">
                    ${item.precio}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>

      {/* ================= BARRA LATERAL ================= */}
      <div
        className="fixed left-0 top-1/2 -translate-y-1/2 z-50"
        onMouseEnter={() => setBarraAbierta(true)}
        onMouseLeave={() => setBarraAbierta(false)}
        onClick={() => navigate("/confirmar")}
      >
        <div
          className={`
            relative
            bg-green-700 text-white
            rounded-r-2xl
            shadow-lg
            transition-all duration-300 ease-in-out
            ${barraAbierta ? "pl-8 pr-6" : "pl-3 pr-2"}
            py-4
            cursor-pointer
            hover:bg-green-800
            hover:shadow-[0_0_30px_rgba(34,197,94,0.9)]
          `}
        >
          <div className="flex items-center gap-3 whitespace-nowrap">
            <span className="text-lg">🧾</span>
            {barraAbierta && (
              <span className="font-semibold tracking-wide">
                Confirmar pedido
              </span>
            )}
          </div>

          {/* LUZ */}
          <span
            className="
              absolute inset-0 rounded-r-2xl
              bg-gradient-to-r
              from-green-400/40
              to-transparent
              blur-xl
              -z-10
            "
          />
        </div>
      </div>

      {/* ================= MENSAJE AGREGADO ================= */}
      {agregado && (
        <div className="fixed bottom-6 right-6 bg-green-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 z-50">
          <Check size={18} />
          <span className="font-medium">
            {agregado} agregado
          </span>
        </div>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="max-w-5xl mx-auto px-4 mt-14 space-y-4">
        <a
          href="tel:8126393399"
          className="flex items-center gap-3 bg-white p-4 rounded-xl shadow hover:bg-gray-50 transition"
        >
          <Phone className="text-green-700" />
          <span className="font-medium text-gray-800">
            Llamar: 812 639 3399
          </span>
        </a>

        <a
          href="https://maps.google.com/?q=Catania 147, Fracc Puerta del Sol, 66070 Cdad. Gral. Escobedo, N.L."
          target="_blank"
          className="flex items-center gap-3 bg-white p-4 rounded-xl shadow hover:bg-gray-50 transition"
        >
          <MapPin className="text-red-700" />
          <span className="font-medium text-gray-800">
            Catania 147, Fracc. Puerta del Sol, Escobedo, N.L.
          </span>
        </a>

        <a
          href="https://www.facebook.com/menysfoodtruck"
          target="_blank"
          className="flex items-center gap-3 bg-white p-4 rounded-xl shadow hover:bg-gray-50 transition"
        >
          <Facebook className="text-blue-700" />
          <span className="font-medium text-gray-800">
            @menysfoodtruck
          </span>
        </a>
      </footer>
    </div>
  );
}
