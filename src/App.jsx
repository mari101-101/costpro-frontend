
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./paginas/auth/Login";
import SinPermiso from "./paginas/auth/SinPermiso";
import DashboardAdmin from "./paginas/admin/DashboardAdmin";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* Rutas públicas */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/sin-permiso" element={<SinPermiso />} />

      {/* Rutas del administrador */}
      <Route element={<ProtectedRoute roles={["ROLE_ADMIN"]} />}>
        <Route path="/admin" element={<DashboardAdmin />} />
      </Route>

      {/* Ruta no encontrada */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}

export default App;
