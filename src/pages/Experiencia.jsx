function Experiencia() {
  return (
    <div className="container mt-5">
      <h1>Mi Experiencia Realizando la Tarea</h1>

      <p>
        En esta sección compartiré el video donde explico mi experiencia
        desarrollando esta aplicación en React.
      </p>

      <div style={{ marginTop: "20px" }}>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/Br-_QPITkIo"
          title="Video de experiencia"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default Experiencia;