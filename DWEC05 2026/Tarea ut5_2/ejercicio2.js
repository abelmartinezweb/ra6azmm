//1.Creamos el botón con el texto "CARGAR"
const boton = document.createElement("button");
boton.textContent = "CARGAR";
boton.classList.add("btn-cargar");

//Lo añadimos al body para que aparezca al entrar en la página
document.body.appendChild(boton);

//2.Al pulsar el botón, desaparece y se crean los elementos
boton.addEventListener("click", () => {
  boton.remove(); //Desaparece el botón

  //Título con tu nombre
  const titulo = document.createElement("h1");
  titulo.textContent = "Abel Martinez";
  titulo.classList.add("titulo");
  document.body.appendChild(titulo);

  //Contenedor de los artículos de la tienda
  const contenedor = document.createElement("div");
  contenedor.classList.add("contenedor");
  document.body.appendChild(contenedor);

  //Recorremos el array "datos"
  datos.forEach((producto) => {
    const articulo = document.createElement("article");
    articulo.classList.add("articulo");

    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.classList.add("articulo-img");

    const nombre = document.createElement("h2");
    nombre.textContent = producto.nombre;
    nombre.classList.add("articulo-nombre");

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;
    descripcion.classList.add("articulo-descripcion");

    const precio = document.createElement("p");
    precio.textContent = `${producto.precio} €`;
    precio.classList.add("articulo-precio");

    // Metemos los datos dentro del artículo y el artículo dentro del contenedor
    articulo.append(imagen, nombre, descripcion, precio);
    contenedor.appendChild(articulo);
  });
});