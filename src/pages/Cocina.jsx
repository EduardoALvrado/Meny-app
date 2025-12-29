import { useState } from "react";

export default function Cocina() {
  const [pedidos, setPedidos] = useState(
    JSON.parse(localStorage.getItem("pedidosConfirmados")) || []
  );

  const cambiarEstado = (id, estado) => {
    const actualizados = pedidos.map((p) =>
      p.id === id ? { ...p, estado } : p
    );

    setPedidos(actualizados);
    localStorage.setItem(
      "pedidosConfirmados",
      JSON.stringify(actualizados)
    );
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Pedidos en cocina</h1>

      <div className="space-y-4">
        {pedidos.map((pedido) => (
          <div
            key={pedido.id}
            className="bg-white rounded-xl shadow p-4 space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold">
                Pedido #{pedido.id}
              </span>
              <span className="capitalize">{pedido.estado}</span>
            </div>

            {pedido.productos.map((p, i) => (
              <p key={i}>• {p.nombre}</p>
            ))}

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => cambiarEstado(pedido.id, "espera")}
                className="px-3 py-1 bg-gray-300 rounded"
              >
                Espera
              </button>
              <button
                onClick={() => cambiarEstado(pedido.id, "preparacion")}
                className="px-3 py-1 bg-yellow-400 rounded"
              >
                Preparación
              </button>
              <button
                onClick={() => cambiarEstado(pedido.id, "enviado")}
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                Enviado
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
