

const resultado = document.querySelector("#resultado")
const transmision = document.querySelector("#transmision")
const color = document.querySelector("#color")
const puertas = document.querySelector("#puertas")
const maximo = document.querySelector("#maximo")
const minimo = document.querySelector("#minimo")


const max = new Date().getFullYear()
const min = max - 10

//Generar un objeto con la búsqueda
const datosBusqueda = {
    marca: "",
    year: "",
    minimo:"",
    maximo:"",
    puertas: "",
    color: "",
    transmision: ""
}

document.addEventListener('DOMContentLoaded', () => {
    mostrarAutos(autos);
    

    llenarSelect();
})

//Cargar lo eventos
marca.addEventListener("change", (e) => {
    datosBusqueda.marca = e.target.value
    console.log(datosBusqueda)

    filtrarAuto()
})

year.addEventListener("change", (e) => {
    datosBusqueda.year = parseInt(e.target.value)
    filtrarAuto()
})

puertas.addEventListener("change", (e) => {
    datosBusqueda.puertas = parseInt(e.target.value)
    filtrarAuto()
})

color.addEventListener("change", (e) => {
    datosBusqueda.color = e.target.value
    filtrarAuto()
})

transmision.addEventListener("change", (e) => {
    datosBusqueda.transmision = e.target.value
    filtrarAuto()
})

minimo.addEventListener("change", (e) => {
    datosBusqueda.minimo = parseInt(e.target.value)
    filtrarAuto()
})

maximo.addEventListener("change", (e) => {
    datosBusqueda.maximo = parseInt( e.target.value)
    filtrarAuto()
})



function mostrarAutos(autos){
    limpiarHTML()

    autos.forEach(auto => {
        const autoHTML = document.createElement("P")
        const { marca, modelo, year, precio, puertas, color, transmision } = auto
        autoHTML.textContent = `
            ${marca}${modelo} - ${year} - ${puertas} PUERTAS - TRANSMISIÓN:${transmision} - PRECIO:${precio} - COLOR:${color}
        `
        resultado.appendChild(autoHTML)
    })
}


function limpiarHTML(){
    while(resultado.firstChild){
        resultado.removeChild(resultado.firstChild)
    }
}

function llenarSelect(){
    for(let i = max; i >= min; i--){
        const opcion = document.createElement("option")
        opcion.value = i;
        opcion.textContent = i
        year.appendChild(opcion)
    }
}

function filtrarAuto() {
    const resultado = autos.filter( fitrarMarca ).filter( filtrarYear ).filter( filtrarTransmision ).filter( filtrarColor ).
                        filter( filtrarPuertas ).filter( filtrarMaxi ).filter( filtrarMin )

 

    if(resultado.length) {
        mostrarAutos(resultado)
    } else {
        limpiarHTML()
        noResultado()
       
    }

}

function noResultado(){
       const noResultado = document.createElement("div")
        noResultado.classList.add("alerta", "error")
        noResultado.textContent = "No hay resultado de ese auto"
        resultado.appendChild(noResultado)
}

function fitrarMarca(auto) {
    const { marca } = datosBusqueda
    if( marca ) {
       return auto.marca === marca
    }

    return auto
}


function filtrarYear(auto) {
    const { year } = datosBusqueda
    if(year) {
       return auto.year === year
    }

    return auto
}


function filtrarMin(auto) {
    const { minimo } = datosBusqueda
    if(minimo) {
       return auto.precio >= minimo
    }

    return auto
}


function filtrarMaxi(auto) {
    const { maximo } = datosBusqueda
    if(maximo) {
       return auto.precio <= maximo
    }

    return auto
}


function filtrarTransmision(auto) {
    const { transmision } = datosBusqueda
    if(transmision) {
       return auto.transmision === transmision
    }

    return auto
}


function filtrarPuertas(auto) {
    const { puertas } = datosBusqueda
    if(puertas) {
       return auto.puertas === puertas
    }

    return auto
}


function filtrarColor(auto) {
    const { color } = datosBusqueda
    if(color) {
       return auto.color === color
    }

    return auto
}