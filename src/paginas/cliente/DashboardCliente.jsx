
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function DashboardCliente() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Cerrar sesión
  const cerrarSesion = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <h1>GestPro - Panel del cliente</h1>

      <h2>Bienvenido, {user?.nombreCompleto}</h2>

      <p>Has ingresado como cliente.</p>

      <button onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}
