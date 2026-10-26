import React from 'react';
import Dorso from '../assets/reverso.png';
export const Carta = ({ campeon, volteada, alHacerClick }) => {
  return (
    <div className="carta-contenedor" onClick={alHacerClick}>
      <div className={`carta-interior ${volteada ? 'volteada' : ''}`}>
        {/* Lado oculto (Dorso de la carta) */}
        <div className="carta-cara carta-dorso">
          <img src={Dorso} alt="Dorso" />
        </div>
        
        {/* Lado revelado (Frente con el campeón) */}
        <div className="carta-cara carta-frente">
          <img src={campeon.imagen} alt={campeon.nombre} />
        </div>
      </div>
    </div>
  );
};