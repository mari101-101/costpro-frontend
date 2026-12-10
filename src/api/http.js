// Cliente HTTP base: agrega la URL del backend y el token JWT automáticamente.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

export async function http(ruta, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    try {
      const token = JSON.parse(sessionStorage.getItem("user"))?.token;
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch {
      // sin sesión válida: se envía sin token
    }
  }

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor. ¿Está encendido el backend?");
  }

  const data = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    // El backend devuelve ApiErrorResponse: { status, error, message, errores }
    const detalle = data?.errores ? Object.values(data.errores).join(". ") : null;
    throw new Error(detalle || data?.message || "Ocurrió un error inesperado");
  }

  return data;
}