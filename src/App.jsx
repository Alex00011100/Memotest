import React from 'react';
import { useMemotest } from './hooks/useMemotest';
import { Tablero } from './componentes/Tablero';
import './App.css'; // Asegurate de tener los estilos que armamos antes
import malphite from './assets/main.png'; // Asegurate de tener la imagen del reverso en esta ruta
function App() {
  const {
    cartas,
    seleccionadas,
    acertadas,
    tiempo,
    estadoJuego,
    iniciarJuego,
    alElegirCarta,
  } = useMemotest();

  // Combinamos las cartas que el usuario acaba de tocar con las que ya adivinó
  // para pasárselas al Tablero y que sepa cuáles mostrar de frente.
  const cartasVolteadas = [...seleccionadas, ...acertadas];

  return (
    <div className="app-contenedor">
      <h1 className="titulo">Memotest Hextech</h1>
      {estadoJuego === 'inactivo' && (
        <img 
          src={malphite} /* Cambiá esto por la ruta o variable de tu imagen */ 
          alt="Decoración Memotest" 
          className="imagen-decorativa" 
        />
      )}
      {/* Mostramos el menú de inicio o el tablero según el estado del juego */}
      {estadoJuego === 'inactivo' ? (
        <div className="menu-inicio">
          <h2>Selecciona la dificultad</h2>
          <div className="botones-dificultad">
            <button onClick={() => iniciarJuego(8)}>Fácil (4x4)</button>
            <button onClick={() => iniciarJuego(10)}>Medio (4x5)</button>
            <button onClick={() => iniciarJuego(18)}>Difícil (6x6)</button>
          </div>
        </div>
      ) : (
        <div className="juego-contenedor">
          <div className="panel-info">
            <h2 className={`temporizador ${tiempo <= 10 ? 'peligro' : ''}`}>
              Tiempo: {tiempo}s
            </h2>
            
            {estadoJuego === 'ganado' && <h2 className="mensaje victoria">¡Victoria! Has encontrado a todos los campeones.</h2>}
            {estadoJuego === 'perdido' && <h2 className="mensaje derrota">¡Derrota! Se acabó el tiempo.</h2>}
            
            <div className="controles-juego">
              {/* Reinicia con la misma cantidad de pares actuales */}
              <button onClick={() => iniciarJuego(cartas.length / 2)}>Reiniciar Partida</button>
              {/* Un truco simple para volver al inicio es recargar la app, o podés crear una función 'volverAlMenu' en tu hook */}
              <button onClick={() => window.location.reload()}>Cambiar Dificultad</button>
            </div>
          </div>

          <Tablero 
            cartas={cartas} 
            alElegirCarta={alElegirCarta} 
            cartasVolteadas={cartasVolteadas} 
          />
        </div>
      )}
    </div>
  );
}

export default App;