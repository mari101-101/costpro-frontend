
import { http } from "./http";

// Obtener todos los productos
export const listarProductos = () =>
  http("/api/productos", {
    method: "GET"
  });
