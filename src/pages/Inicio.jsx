import foto from "../assets/foto.jpg";

function Inicio() {
  return (
    <div className="container mt-5 text-center">

      <h1 className="mb-4">
        Mi Aplicación React
      </h1>

      <img
        src={foto}
        alt="Foto"
        className="rounded-circle"
        width="180"
      />

      <h2 className="mt-3">
        Brandy Alcántara Arias 
      </h2>
      <h2>
        2023-1877
      </h2>

      <p>
        Brandyaria@gmail.com
      </p>

    </div>
  );
}

export default Inicio;