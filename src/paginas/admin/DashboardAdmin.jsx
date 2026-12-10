
import { useAuth } from "../../hooks/useAuth";
import "../../styles/dashboardAdmin.css";

const indicadores = [
  {
    titulo: "Productos activos",
    valor: "—",
    icono: "fa-solid fa-box",
    color: "verde"
  },
  {
    titulo: "Insumos activos",
    valor: "—",
    icono: "fa-solid fa-boxes-stacked",
    color: "turquesa"
  },
  {
    titulo: "Ventas del mes",
    valor: "—",
    icono: "fa-solid fa-cart-shopping",
    color: "vinotinto"
  },
  {
    titulo: "Producción del mes",
    valor: "—",
    icono: "fa-solid fa-industry",
    color: "oliva"
  }
];

const accesos = [
  {
    nombre: "Insumos",
    icono: "fa-solid fa-boxes-stacked",
    color: "verde"
  },
  {
    nombre: "Proveedores",
    icono: "fa-solid fa-truck",
    color: "oliva"
  },
  {
    nombre: "Productos",
    icono: "fa-solid fa-box",
    color: "turquesa"
  },
  {
    nombre: "Ventas",
    icono: "fa-solid fa-cart-shopping",
    color: "vinotinto"
  }
];

export default function DashboardAdmin() {

  const { user } = useAuth();

  const fecha = new Date().toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="gp-dashboard">

      {/* Bienvenida */}

      <section className="gp-bienvenida">

        <div className="gp-bienvenida-texto">

          <span className="gp-bienvenida-etiqueta">
            TU CENTRO DE OPERACIONES
          </span>

          <h1>
            ¡Bienvenido, {user?.nombreCompleto || "Administrador"}!
          </h1>

          <p>
            Gestiona, organiza y controla tu producción
            desde un solo lugar.
          </p>

          <span className="gp-fecha">
            <i className="fa-regular fa-calendar"></i>
            {fecha}
          </span>

        </div>

        <div className="gp-bienvenida-decoracion">
          <i className="fa-solid fa-cubes"></i>
        </div>

      </section>

      {/* Indicadores */}

      <section className="gp-resumen">

        <h2>Resumen de tu negocio</h2>

        <div className="gp-indicadores">

          {indicadores.map((item) => (

            <article
              key={item.titulo}
              className={`gp-indicador ${item.color}`}
            >

              <div className="gp-indicador-superior">

                <span>{item.titulo}</span>

                <div className="gp-indicador-icono">
                  <i className={item.icono}></i>
                </div>

              </div>

              <h3>{item.valor}</h3>

              <small>Datos del sistema</small>

            </article>

          ))}

        </div>

      </section>

      {/* Accesos rápidos y alertas */}

      <div className="gp-dashboard-grid">

        <section className="gp-panel">

          <h2>
            <i className="fa-solid fa-bolt"></i>
            Accesos rápidos
          </h2>

          <p>Accede a los módulos principales.</p>

          <div className="gp-accesos">

            {accesos.map((acceso) => (

              <button
                key={acceso.nombre}
                className={`gp-acceso ${acceso.color}`}
                disabled
              >

                <i className={acceso.icono}></i>

                <span>{acceso.nombre}</span>

              </button>

            ))}

          </div>

        </section>

        <section className="gp-panel gp-panel-alertas">

          <h2>
            <i className="fa-solid fa-triangle-exclamation"></i>
            Alertas de inventario
          </h2>

          <p>Insumos que requieren atención.</p>

          <div className="gp-alertas-vacio">

            <i className="fa-regular fa-bell"></i>

            <span>
              Pendiente de conexión al servidor.
            </span>

          </div>

        </section>

      </div>

    </div>
  );
}
