
import { listarProductos } from "../api/productos";

// Obtener todos los productos
export const obtenerProductos = async () => {
  return await listarProductos();
};

// Contar los productos activos
export const contarProductosActivos = async () => {

  const productos = await obtenerProductos();

  return productos.filter(
    producto => producto.estado === true
  ).length;

};
