const btnSincrono =document.getElementById("btn-sincrono");
const btnAsincrono =document.getElementById("btn-asincrono");

btnSincrono.addEventListener("click",()=>{
    function primeraTarea(){
        console.log("Tare 1 empezando...");
        for(let i=0; i<10000000000; i++);{}
        console.log("Tarea 1 terminada");
    }

    function segundaTarea(){
        console.log("Tarea 2 terminada");
    }

    console.log("El codigo empezo");
    primeraTarea();
    segundaTarea();
    console.log("El codigo a terminado");
});

btnAsincrono.addEventListener("click",()=>{
    function primeraTarea(){
        console.log("Tarea 1 empezando...");
        setTimeout(()=>{
            console.log("Tarea 1 terminada");
        }, 2000);  
    }

    function segundaTarea(){
        console.log("Tarea 2 terminada");
    }

    console.log("El codigo empezo");
    primeraTarea();
    segundaTarea();
    console.log("El codigo a terminado");
});

//Manejo de Json
const respuestaJson='{"nombre":"Carlos","edad":30, "habilidades":["JavaScript","html","css","java"]}';

const usuario=JSON.parse(respuestaJson);
console.log(usuario.nombre);
console.log(usuario.edad);
console.log(usuario.habilidades[2]);

//Modificar el objeto
usuario.nombre="Juan";
usuario.edad=23;

const JsonActualizado=JSON.stringify(usuario);
console.log(JsonActualizado);