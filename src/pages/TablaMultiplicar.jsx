import { useState } from "react";

function TablaMultiplicar() {
  const [numero, setNumero] = useState("");
  const [tabla, setTabla] = useState([]);

  const generarTabla = () => {
    let resultado = [];

    for (let i = 1; i <= 13; i++) {
      resultado.push(
        `${numero} x ${i} = ${numero * i}`
      );
    }

    setTabla(resultado);
  };

  return (
    <div className="card-custom">
  
      <h1 className="titulo">
        Tabla de Multiplicar
      </h1>
  
      <input
        type="number"
        className="form-control mb-3"
        placeholder="Ingrese un número"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />
  
      <button
        className="btn btn-primary"
        onClick={generarTabla}
      >
        Generar Tabla
      </button>
  
      <div className="mt-4">
        {tabla.map((linea, index) => (
          <p key={index}>{linea}</p>
        ))}
      </div>
  
    </div>
  );
}

export default TablaMultiplicar;