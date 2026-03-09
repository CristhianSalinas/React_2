import { useState } from "react";

function Estado(){
    const [Numero, setNumero] = useState(0); // Estado numerico
    return (
        <div>
            <h3>Contador: {Numero}</h3>
            <buttom onClick={() => setNumero(Numero + 1)}>Aumentar </buttom>
            <buttom onClick={() => setNumero(Numero - 1)}>Disminuir</buttom>
            <buttom onClick={() => setNumero(0)}>Resetear</buttom>
        </div>
    )
}

export default Estado