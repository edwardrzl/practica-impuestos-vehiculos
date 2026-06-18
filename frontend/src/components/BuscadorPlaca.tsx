import { useState } from 'react'


interface BuscadorPlacaProps {
  onPlaca: (placa: string) => void;
}

export default function BuscadorPlaca({onPlaca}: BuscadorPlacaProps) {
    
    const [placa, setPlaca] = useState('')

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const limpia = placa.toUpperCase().trim().replace(/\s/g, '');

        if (limpia.length < 5 || limpia.length > 7) {
        console.log('La placa debe tener entre 5 y 7 caracteres');
        return; 
        }

        onPlaca(limpia);
        setPlaca('');
    }

    return (
        <div>
            <h2>Escribe la placa del vehículo a consultar</h2>
            <form onSubmit={handleSubmit}>
                <input id="placa"
                type="text"
                value={placa}
                onChange={(e) => setPlaca(e.target.value.toUpperCase())}
                placeholder="ABC123"
                maxLength={7} autoFocus/>
                <button type="submit">Buscar</button>
            </form>
        </div>
    )
}