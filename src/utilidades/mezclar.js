// Función para mezclar los campeones
export const generarTableroDinamico = (cartasBase, cantidadPares) => {
  // 1 y 2. Mezclar el pool completo de 20 y cortar los necesarios
  const campeonesSeleccionados = [...cartasBase]
    .sort(() => Math.random() - 0.5)
    .slice(0, cantidadPares);

  // 3. Duplicar para armar los pares
  const mazoDuplicado = [...campeonesSeleccionados, ...campeonesSeleccionados];

  // 4. Mezclar el mazo final y agregar id único
  return mazoDuplicado
    .sort(() => Math.random() - 0.5)
    .map((carta) => ({ ...carta, idUnico: Math.random() }));
};