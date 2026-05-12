import "./App.css";

const visualizaciones = [
  {
    numero: "01",
    titulo: "Ventas por mes",
    imagen: "/powerbi/img/ventas-mes.png",
    descripcion:
      "Esta visualización muestra la evolución de las ventas durante el periodo analizado. Permite identificar los meses con mayor y menor movimiento comercial dentro de la tienda.",
  },
  {
    numero: "02",
    titulo: "Ventas por categoría",
    imagen: "/powerbi/img/ventas-categoria.png",
    descripcion:
      "Este gráfico permite comparar las ventas según la categoría de producto. Ayuda a reconocer qué grupos, como celulares o accesorios, generan mayor participación en los ingresos.",
  },
  {
    numero: "03",
    titulo: "Ventas por sucursal",
    imagen: "/powerbi/img/ventas-sucursal.png",
    descripcion:
      "Esta visualización compara el rendimiento de las diferentes sucursales. Permite identificar qué sede tiene mayor participación en las ventas totales.",
  },
  {
    numero: "04",
    titulo: "Ventas por método de pago",
    imagen: "/powerbi/img/metodo-pago.png",
    descripcion:
      "Este gráfico muestra cómo se distribuyen las ventas según el método de pago utilizado por los clientes, como efectivo, transferencia, tarjeta de crédito o tarjeta de débito.",
  },
];

function App() {
  return (
    <main className="page">
      <header className="hero">
        <div className="hero-content">
          <span className="tag">Proyecto Power BI</span>

          <h1>Dashboard de Ventas</h1>

          <p className="subtitle">
            Análisis de ventas para una tienda de celulares y accesorios
            tecnológicos mediante Power BI.
          </p>

          <div className="student-info">
            <span>Estudiante: Jean Pierre Ramirez</span>
            <span>Asignatura: Tópicos de Base de Datos</span>
            <span>Herramienta: Power BI Desktop</span>
          </div>
        </div>
      </header>

      <section className="container intro-grid">
        <article className="card large-card">
          <h2>Descripción del caso analizado</h2>
          <p>
            El proyecto analiza las ventas de una tienda dedicada a la
            comercialización de celulares y accesorios tecnológicos. Para el
            análisis se utilizaron datos relacionados con ventas, productos,
            clientes y sucursales.
          </p>

          <p>
            La información fue importada desde Excel, limpiada y transformada
            en Power Query. Posteriormente, se creó un modelo de relaciones en
            Power BI y se diseñó un dashboard interactivo para facilitar la
            interpretación de los resultados comerciales.
          </p>
        </article>

        <article className="card">
          <h2>Tablas utilizadas</h2>
          <ul className="table-list">
            <li>tblVentas</li>
            <li>tblProductos</li>
            <li>tblClientes</li>
            <li>tblSucursales</li>
          </ul>
        </article>
      </section>

      <section className="container">
        <article className="card">
          <h2>Objetivo del proyecto</h2>
          <p>
            Analizar el comportamiento de las ventas de una tienda de celulares
            y accesorios tecnológicos mediante Power BI, aplicando procesos de
            limpieza, transformación, modelado de datos, creación de medidas DAX
            y visualizaciones interactivas para apoyar la toma de decisiones.
          </p>
        </article>
      </section>

      <section className="container">
        <h2 className="section-title">Proceso realizado</h2>

        <div className="process-grid">
          <div className="process-item">
            <span>1</span>
            <p>Importación del archivo Excel en Power BI.</p>
          </div>

          <div className="process-item">
            <span>2</span>
            <p>Limpieza de datos y corrección de tipos de datos.</p>
          </div>

          <div className="process-item">
            <span>3</span>
            <p>Eliminación de duplicados y tratamiento de valores nulos.</p>
          </div>

          <div className="process-item">
            <span>4</span>
            <p>Transformación de fechas y creación de columnas calculadas.</p>
          </div>

          <div className="process-item">
            <span>5</span>
            <p>Creación del modelo de relaciones entre tablas.</p>
          </div>

          <div className="process-item">
            <span>6</span>
            <p>Diseño del dashboard con gráficos, KPI y segmentadores.</p>
          </div>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Visualizaciones principales</h2>

        <div className="visual-grid">
          {visualizaciones.map((item) => (
            <article className="visual-card" key={item.titulo}>
              <div className="visual-header">
                <span>{item.numero}</span>
                <h3>{item.titulo}</h3>
              </div>

              <img src={item.imagen} alt={item.titulo} />

              <div className="visual-body">
                <p>{item.descripcion}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container result-grid">
        <article className="card">
          <h2>Interpretación de resultados</h2>
          <p>
            El dashboard permite observar el comportamiento general de las
            ventas de la tienda. Las visualizaciones muestran información
            relevante sobre la evolución mensual de las ventas, el rendimiento
            por categoría, la participación de cada sucursal y los métodos de
            pago más utilizados por los clientes.
          </p>

          <p>
            A partir de estos resultados, la empresa puede identificar los
            periodos con mayor movimiento comercial, las categorías con mejor
            desempeño, las sucursales más representativas y las formas de pago
            más frecuentes.
          </p>
        </article>

        <article className="card dark-card">
          <h2>Conclusión</h2>
          <p>
            El desarrollo del proyecto permitió aplicar procesos de importación,
            limpieza, transformación, modelado y visualización de datos en Power
            BI. El sistema de ventas de celulares y accesorios tecnológicos fue
            adecuado para el análisis, ya que contiene información numérica,
            fechas, productos, clientes y sucursales.
          </p>

          <p>
            Power BI permitió convertir los datos en indicadores visuales claros
            e interactivos, facilitando la interpretación de la información y el
            apoyo a la toma de decisiones comerciales.
          </p>
        </article>
      </section>

      <footer className="footer">
        <p>Proyecto desarrollado como práctica de Power BI</p>
      </footer>
    </main>
  );
}

export default App;