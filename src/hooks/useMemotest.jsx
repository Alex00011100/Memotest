import { useState, useEffect } from 'react';
import { poolCampeones } from '../datos/cartas';
import { generarTableroDinamico } from '../utilidades/mezclar';

export const useMemotest = () => {
  // Estados principales del juego
  const [cartas, setCartas] = useState([]);
  const [seleccionadas, setSeleccionadas] = useState([]);
  const [acertadas, setAcertadas] = useState([]);
  const [tiempo, setTiempo] = useState(60); // 60 segundos por defecto
  const [estadoJuego, setEstadoJuego] = useState('inactivo'); // 'inactivo', 'jugando', 'ganado', 'perdido'

  // Función para arrancar o reiniciar una partida
  const iniciarJuego = (cantidadPares = 10) => {
    const nuevoTablero = generarTableroDinamico(poolCampeones, cantidadPares);
    setCartas(nuevoTablero);
    setSeleccionadas([]);
    setAcertadas([]);
    setTiempo(60); // Podés ajustar el tiempo según la dificultad
    setEstadoJuego('jugando');
  };

  // Función que se ejecuta al hacer clic en una carta
  const alElegirCarta = (carta) => {
    // Evitamos clics si el juego no está activo, si ya hay 2 seleccionadas, 
    // o si clickea una carta ya acertada o ya seleccionada
    if (
      estadoJuego !== 'jugando' ||
      seleccionadas.length >= 2 ||
      acertadas.some((c) => c.idUnico === carta.idUnico) ||
      seleccionadas.some((c) => c.idUnico === carta.idUnico)
    ) {
      return;
    }

    setSeleccionadas((prev) => [...prev, carta]);
  };

  // Efecto para validar si las dos cartas seleccionadas coinciden
  useEffect(() => {
    if (seleccionadas.length === 2) {
      const [primera, segunda] = seleccionadas;

      // Comparamos por el nombre del campeón (según la estructura de tu cartas.js)
      if (primera.nombre === segunda.nombre) {
        setAcertadas((prev) => [...prev, primera, segunda]);
        setSeleccionadas([]);
      } else {
        // Si no coinciden, esperamos 1 segundo y las volvemos a voltear
        setTimeout(() => {
          setSeleccionadas([]);
        }, 1000);
      }
    }
  }, [seleccionadas]);

  // Efecto para manejar el temporizador y la condición de derrota
  useEffect(() => {
    let intervalo;
    if (estadoJuego === 'jugando' && tiempo > 0) {
      intervalo = setInterval(() => {
        setTiempo((prev) => prev - 1);
      }, 1000);
    } else if (tiempo === 0 && estadoJuego === 'jugando') {
      setEstadoJuego('perdido');
    }

    // Cleanup del intervalo al desmontar o cambiar dependencias
    return () => clearInterval(intervalo);
  }, [tiempo, estadoJuego]);

  // Efecto para manejar la condición de victoria
  useEffect(() => {
    if (cartas.length > 0 && acertadas.length === cartas.length) {
      setEstadoJuego('ganado');
    }
  }, [acertadas, cartas]);

  // Retornamos todo lo que la interfaz (App.jsx) va a necesitar
  return {
    cartas,
    seleccionadas,
    acertadas,
    tiempo,
    estadoJuego,
    iniciarJuego,
    alElegirCarta,
  };
};