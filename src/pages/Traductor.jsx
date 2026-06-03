import { useState } from "react";

function Traductor() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");

  const unidades = [
    "", "uno", "dos", "tres", "cuatro",
    "cinco", "seis", "siete", "ocho", "nueve"
  ];

  const especiales = {
    10: "diez",
    11: "once",
    12: "doce",
    13: "trece",
    14: "catorce",
    15: "quince",
    20: "veinte",
    100: "cien",
    1000: "mil"
  };

  const convertir = (n) => {
    n = Number(n);

    if (especiales[n]) return especiales[n];

    if (n < 10) return unidades[n];

    if (n < 20) {
      return "dieci" + unidades[n - 10];
    }

    if (n < 30) {
      return "veinti" + unidades[n - 20];
    }

    const decenas = [
      "", "", "veinte", "treinta", "cuarenta",
      "cincuenta", "sesenta", "setenta",
      "ochenta", "noventa"
    ];

    if (n < 100) {
      const d = Math.floor(n / 10);
      const u = n % 10;

      return u === 0
        ? decenas[d]
        : decenas[d] + " y " + unidades[u];
    }

    const centenas = [
      "", "ciento", "doscientos", "trescientos",
      "cuatrocientos", "quinientos",
      "seiscientos", "setecientos",
      "ochocientos", "novecientos"
    ];

    if (n < 1000) {
      const c = Math.floor(n / 100);
      const resto = n % 100;

      return resto === 0
        ? centenas[c]
        : centenas[c] + " " + convertir(resto);
    }

    return "mil";
  };

  const traducir = () => {
    if (numero < 1 || numero > 1000) {
      setResultado("Ingrese un número entre 1 y 1000");
      return;
    }

    setResultado(convertir(numero));
  };

  return (
    <div className="card-custom">
  
      <h1 className="titulo">
        Traductor de Números
      </h1>
  
      <input
        type="number"
        className="form-control mb-3"
        placeholder="Ingrese un número del 1 al 1000"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />
  
      <button
        className="btn btn-primary"
        onClick={traducir}
      >
        Traducir
      </button>
  
      <div className="resultado">
        {resultado}
      </div>
  
    </div>
  );
}

export default Traductor;