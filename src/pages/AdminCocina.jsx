import { useEffect, useState } from "react";
import { CheckCircle, Clock, Flame, Trash2 } from "lucide-react";

export default function AdminCocina() {
  const [pedidos, setPedidos] = useState([]);

  /* ===============================
     CARGAR PEDIDOS
  ================================ */
  useEffect(() => {
    cargarPedidos();
  }, []);

  const cargarPedidos = () => {
    const data = JSON.parse(localStorage.getItem("pedidos")) || [];
    setPedidos(data);
  };

  /* ===============================
     CAMBIAR ESTADO
  ================================ */
  const cambiarEstado = (index, nuevoEstado) => {
    const nuevosPedidos = [...pedidos];
    nuevosPedidos[index].estado = nuevoEstado;
    setPedidos(nuevosPedidos);
    localStorage.setItem("pedidos", JSON.stringify(nuevosPedidos));
  };

  /* ===============================
     BORRAR PEDIDO
  ================================ */
  const eliminarPedido = (index) => {
    const nuevosPedidos = pedidos.filter((_, i) => i !== index);
    setPedidos(nuevosPedidos);
    localStorage.setItem("pedidos", JSON.stringify(nuevosPedidos));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <header className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">
          👨‍🍳 Panel de Cocina
        </h1>
        <p className="text-gray-500">
          Administración de pedidos en tiempo real
        </p>
      </header>

      {/* CONTENIDO */}
      <main className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">

        {/* EN ESPERA */}
        <EstadoColumna
          titulo="En espera"
          icono={<Clock className="text-yellow-500" />}
          color="border-yellow-400"
          pedidos={pedidos}
          estado="En espera"
          cambiarEstado={cambiarEstado}
          eliminarPedido={eliminarPedido}
        />

        {/* EN PREPARACIÓN */}
        <EstadoColumna
          titulo="En preparación"
          icono={<Flame className="text-orange-500" />}
          color="border-orange-400"
          pedidos={pedidos}
          estado="En preparación"
          cambiarEstado={cambiarEstado}
          eliminarPedido={eliminarPedido}
        />

        {/* LISTO / ENVIADO */}
        <EstadoColumna
          titulo="Listo / Enviado"
          icono={<CheckCircle className="text-green-600" />}
          color="border-green-500"
          pedidos={pedidos}
          estado="Listo"
          cambiarEstado={cambiarEstado}
          eliminarPedido={eliminarPedido}
        />
      </main>
    </div>
  );
}

/* ===============================
   COMPONENTE DE COLUMNA
================================ */
function EstadoColumna({
  titulo,
  icono,
  color,
  pedidos,
  estado,
  cambiarEstado,
  eliminarPedido,
}) {
  return (
    <section className={`bg-white rounded-xl shadow p-4 border-t-4 ${color}`}>
      <div className="flex items-center gap-2 mb-4">
        {icono}
        <h2 className="text-lg font-bold text-gray-800">{titulo}</h2>
      </div>

      <div className="space-y-4">
        {pedidos
          .map((pedido, index) => ({ ...pedido, index }))
          .filter((pedido) => pedido.estado === estado)
          .map((pedido) => (
            <div
              key={pedido.index}
              className="bg-gray-50 rounded-lg p-4 shadow-sm"
            >
              <p className="font-semibold text-gray-800">
                {pedido.nombre}
              </p>
              <p className="text-sm text-gray-500">
                ${pedido.precio}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(pedido.fecha).toLocaleString()}
              </p>

              {/* ACCIONES */}
              <div className="flex flex-wrap gap-2 mt-4">
                {estado !== "En espera" && (
                  <button
                    onClick={() =>
                      cambiarEstado(pedido.index, "En espera")
                    }
                    className="px-3 py-1 text-xs rounded bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                  >
                    Espera
                  </button>
                )}

                {estado !== "En preparación" && (
                  <button
                    onClick={() =>
                      cambiarEstado(pedido.index, "En preparación")
                    }
                    className="px-3 py-1 text-xs rounded bg-orange-100 text-orange-700 hover:bg-orange-200"
                  >
                    Preparar
                  </button>
                )}

                {estado !== "Listo" && (
                  <button
                    onClick={() =>
                      cambiarEstado(pedido.index, "Listo")
                    }
                    className="px-3 py-1 text-xs rounded bg-green-100 text-green-700 hover:bg-green-200"
                  >
                    Listo
                  </button>
                )}

                <button
                  onClick={() => eliminarPedido(pedido.index)}
                  className="ml-auto text-red-600 hover:text-red-800"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}

        {pedidos.filter((p) => p.estado === estado).length === 0 && (
          <p className="text-sm text-gray-400 italic">
            No hay pedidos
          </p>
        )}
      </div>
    </section>
  );
}
