import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function ConfirmarPedido() {
  const navigate = useNavigate();
  const [pedidos, setPedidos] = useState([]);
  const [tipoEntrega, setTipoEntrega] = useState("Presencial");
  const [direccion, setDireccion] = useState("");
  const [confirmado, setConfirmado] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("pedidos")) || [];
    setPedidos(data);
  }, []);

  const total = pedidos.reduce((acc, p) => acc + p.precio, 0);

  const confirmarPedido = () => {
    const pedidosActualizados = pedidos.map((p) => ({
      ...p,
      tipoEntrega,
      direccion: tipoEntrega === "Envío" ? direccion : "",
      estado: "En espera",
    }));

    localStorage.setItem("pedidos", JSON.stringify(pedidosActualizados));
    setConfirmado(true);

    setTimeout(() => {
      navigate("/");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
      <header className="bg-green-800 text-white p-5 text-center">
        <h1 className="text-2xl font-extrabold">
          Confirmar pedido
        </h1>
        <p className="text-sm opacity-90">
          Revisa tu pedido antes de enviarlo a cocina
        </p>
      </header>

      {/* CONTENIDO */}
      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* IZQUIERDA - LISTA */}
        <section className="md:col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold mb-4">
              Productos seleccionados
            </h2>

            {pedidos.length === 0 && (
              <p className="text-gray-500">
                No hay productos agregados.
              </p>
            )}

            {pedidos.map((p, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b last:border-0 py-3"
              >
                <span className="font-medium">
                  {p.nombre}
                </span>
                <span className="font-bold text-green-700">
                  ${p.precio}
                </span>
              </div>
            ))}
          </div>

          {/* TIPO ENTREGA */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold mb-3">
              Tipo de entrega
            </h2>

            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Presencial"
                  checked={tipoEntrega === "Presencial"}
                  onChange={() => setTipoEntrega("Presencial")}
                />
                Presencial
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="Envío"
                  checked={tipoEntrega === "Envío"}
                  onChange={() => setTipoEntrega("Envío")}
                />
                Envío
              </label>
            </div>

            {tipoEntrega === "Envío" && (
              <input
                type="text"
                placeholder="Dirección de entrega"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                className="w-full mt-3 border rounded-lg p-2"
              />
            )}
          </div>
        </section>

        {/* DERECHA - RESUMEN */}
        <aside className="bg-white rounded-xl shadow p-5 h-fit sticky top-6">
          <h2 className="text-lg font-bold mb-4">
            Resumen
          </h2>

          <div className="flex justify-between mb-2">
            <span>Total</span>
            <span className="font-bold text-green-700">
              ${total}
            </span>
          </div>

          <button
            onClick={confirmarPedido}
            disabled={pedidos.length === 0}
            className="w-full mt-4 bg-green-700 text-white py-3 rounded-xl hover:bg-green-800 transition disabled:opacity-50"
          >
            Confirmar pedido
          </button>

          <button
            onClick={() => navigate("/")}
            className="w-full mt-2 text-sm text-gray-600 hover:underline"
          >
            Volver al menú
          </button>
        </aside>
      </div>

      {/* CONFIRMADO */}
      {confirmado && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <CheckCircle className="mx-auto text-green-700" size={48} />
            <h3 className="text-lg font-bold mt-3">
              Pedido enviado a cocina
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Regresando al menú...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
