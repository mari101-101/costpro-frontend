
import { Routes, Route, Navigate } from "react-router-dom";

// Páginas de autenticación
import Login from "./paginas/auth/Login";
import Registro from "./paginas/auth/Registro";
import SinPermiso from "./paginas/auth/SinPermiso";

// Dashboards
import DashboardAdmin from "./paginas/admin/DashboardAdmin";
import DashboardCliente from "./paginas/cliente/DashboardCliente";
import DashboardTrabajador from "./paginas/trabajador/DashboardTrabajador";

// Rutas protegidas
import ProtectedRoute from "./routes/ProtectedRoute";

// Layouts
import LayoutAdmin from "./componentes/LayoutAdmin";
import LayoutCliente from "./componentes/LayoutCliente";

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

      <Route
        element={<ProtectedRoute roles={["ROLE_ADMIN"]} />}
      >

        <Route path="/admin" element={<LayoutAdmin />}>

          <Route index element={<DashboardAdmin />} />

        </Route>

      </Route>

      {/* Rutas del cliente */}

      <Route
        element={<ProtectedRoute roles={["ROLE_CLIENTE"]} />}
      >

        <Route path="/cliente" element={<LayoutCliente />}>

          <Route index element={<DashboardCliente />} />

          {/* Módulos pendientes de implementar */}

          <Route
            path="productos"
            element={<Navigate to="/cliente" replace />}
          />

          <Route
            path="pedidos"
            element={<Navigate to="/cliente" replace />}
          />

          <Route
            path="carrito"
            element={<Navigate to="/cliente" replace />}
          />

          <Route
            path="perfil"
            element={<Navigate to="/cliente" replace />}
          />

        </Route>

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

      {/* Ruta no encontrada */}

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>

  );
}

export default App;
