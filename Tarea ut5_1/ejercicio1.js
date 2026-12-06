//1. Modifica el contenido del título, poniéndole tu nombre.

//Selecciono el titulo mediante el id:
let titulo = document.querySelector("#titulo");

//Cambio el texto contenido:
titulo.textContent = "Abel Martinez";



//2. Modifica la imagen que muestra el segundo artículo.

//Selecciono todos los articulos que se guardaran en un array:
let articulos = document.querySelectorAll("article");

//Selecciono la primera imagen dentro del segundo articulo:
let imagen = articulos[1].querySelector("img");

//Cambio el contenido del atributo src:
imagen.src = "https://picsum.photos/id/237/200/200";



//3. Oculta el último articulo.

//Selecciono el ultimo articulo, uno menos que la longitud del array con los articulos:
let ultimo = articulos[articulos.length - 1];

//Cambio el display del articulo:
ultimo.style.display = "none";


//4. Recorre los artículos y añade al inicio de la cabecera el número de noticia (1- Hospitalizado...)

articulos.forEach((articulo, indice) => {
  const primerDiv = articulo.querySelector("div");

  if (primerDiv) {
    const h3 = document.createElement("h3");
    h3.textContent = `${indice + 1}- `;

    // Añade el <h3> como primer hijo dentro del primer <div>
    primerDiv.prepend(h3);

    // Punto 5: añade la clase "cabecera" al primer <div>
    primerDiv.classList.add("cabecera");
  }

  // Punto 6: sustituye "Servicio Murciano de Salud" por "S.M.S"
  articulo.innerHTML = articulo.innerHTML.replaceAll(
    "Servicio Murciano de Salud",
    "S.M.S"
  );
});
    