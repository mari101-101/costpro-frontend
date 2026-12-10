
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function DashboardTrabajador() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <h1>GestPro - Panel del trabajador</h1>

      <h2>Bienvenido, {user?.nombreCompleto}</h2>

      <p>Has ingresado como trabajador.</p>

      <button onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}
