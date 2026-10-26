import React from 'react';
import { Carta } from './Carta';

export const Tablero = ({ cartas, alElegirCarta, cartasVolteadas }) => {
  let columnas = 4;
  if (cartas.length === 20) columnas = 5;
  if (cartas.length === 36) columnas = 6; // Modo difícil

  return (
    <div 
      className="tablero" 
      style={{ gridTemplateColumns: `repeat(${columnas}, 1fr)` }}
    >
      {cartas.map((carta) => (
        <Carta 
          key={carta.idUnico} 
          campeon={carta} 
          volteada={cartasVolteadas.includes(carta)} 
          alHacerClick={() => alElegirCarta(carta)} 
        />
      ))}
    </div>
  );
};