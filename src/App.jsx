
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./paginas/auth/Login";
import Registro from "./paginas/auth/Registro";
import SinPermiso from "./paginas/auth/SinPermiso";

import DashboardAdmin from "./paginas/admin/DashboardAdmin";
import DashboardCliente from "./paginas/cliente/DashboardCliente";
import DashboardTrabajador from "./paginas/trabajador/DashboardTrabajador";

import ProtectedRoute from "./routes/ProtectedRoute";
import LayoutAdmin from "./componentes/LayoutAdmin";

function App() {
  return (
    <Routes>

      {/* Rutas públicas */}

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route path="/login" element={<Login />} />

      <Route path="/registro" element={<Registro />} />

      <Route path="/sin-permiso" element={<SinPermiso />} />

      {/* Rutas del administrador */}

    <Route element={<ProtectedRoute roles={["ROLE_ADMIN"]} />}>

       <Route path="/admin" element={<LayoutAdmin />}>

        <Route index element={<DashboardAdmin />} />

       </Route>

      </Route>

      {/* Rutas del cliente */}

      <Route
        element={<ProtectedRoute roles={["ROLE_CLIENTE"]} />}
      >

        <Route
          path="/cliente"
          element={<DashboardCliente />}
        />

      </Route>

      {/* Rutas del trabajador */}

      <Route
        element={<ProtectedRoute roles={["ROLE_TRABAJADOR"]} />}
      >

        <Route
          path="/trabajador"
          element={<DashboardTrabajador />}
        />

      </Route>

      {/* Rutas no encontradas */}

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default App;
