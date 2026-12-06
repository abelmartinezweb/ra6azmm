import { pintarTabla } from "./utilidades.js";

const juegos = [
  { juego: "Zelda", plataforma: "Switch", nota: 10 },
  { juego: "Halo", plataforma: "Xbox", nota: 8 },
  { juego: "Detroit Become Human", plataforma: "Xbox", nota: 8 },
  { juego: "World of Warcraft", plataforma: "PC", nota: 8.3 }
];

pintarTabla(document.body, juegos);