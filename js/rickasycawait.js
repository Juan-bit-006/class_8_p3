async function obtenerPersonajes() {
    try {
        //declarar const para obtener la respuesta
        const response= await fetch("https://rickandmortyapi.com/api/character");
        const data=await response .json();
        console.log(data);
        
        data.results.forEach(personaje =>{
        const div=document.createElement("div");
        div.classList.add("personaje");
        div.innerHTML=`
        <img src="${personaje.image}" alt="${personaje.name}">
        <h3> ${personaje.name} </h3>
        <p> Escpecie: ${personaje.species} </p> 
        <p> Estado: ${personaje.status} </p>
        `;

        contenedor.appendChild(div);
    });    

    } catch (error) {
        console.log("Error al obtener los personajes ", error);
    }
}

//llamar a la funcionpara ejecutar
obtenerPersonajes();