export function pintarTabla(padre, lista) {
  const tabla = document.createElement("table");
  tabla.border = "1";

  for (const item of lista) {
    const fila = document.createElement("tr");
    for (const valor of Object.values(item)) {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
    }
    tabla.appendChild(fila);
  }

  padre.appendChild(tabla);
}