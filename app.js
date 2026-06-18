let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// AGREGAR PRODUCTOS AL CARRITO
function agregarCarrito(nombre, precio){

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    alert(nombre + " agregado al carrito 🛒");
}

// VACIAR CARRITO
function vaciarCarrito(){

    carrito = [];

    localStorage.removeItem("carrito");

    alert("Carrito vaciado");

    location.reload();
}

// BUSCADOR DE PRODUCTOS
function buscarProducto(){

    let filtro = document
    .getElementById("buscar")
    ?.value
    .toLowerCase();

    if(!filtro) return;

    let productos =
    document.querySelectorAll(".card");

    productos.forEach(card => {

        let nombre =
        card.querySelector("h3")
        .textContent
        .toLowerCase();

        if(nombre.includes(filtro)){

            card.style.display = "";

        }else{

            card.style.display = "none";

        }

    });
}

// ACTIVAR BUSCADOR
document.addEventListener("DOMContentLoaded", function(){

    let buscador =
    document.getElementById("buscar");

    if(buscador){

        buscador.addEventListener(
            "keyup",
            buscarProducto
        );

    }

});