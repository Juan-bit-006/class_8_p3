fetch("https://rickandmortyapi.com/api/character")

.then(Response => {
    return Response.json()
})

.then(data => {
    const contenedor = document.getElementById("contenedor");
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
})

.catch(error => {
    console.log("Error al obetener los personajes ", error);
});