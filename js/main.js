const productos = ["telefononegro", "rocky", "avatar"];
const precios = [20000, 10000, 17000];
let carrito = [];
let total = 0;

//funciones

function mostrarProductos() {
  let mensaje = "entradas disponibles:\n";
  for (let i = 0; i < productos.length; i++) {
    mensaje += `${i + 1}. ${productos[i]} - $${precios[i]}\n`;
  }
  alert(mensaje);
}

function agregarAlCarrito() {
  let eleccion = parseInt(prompt("Ingresa el número de la entrada que deseas agregar:"));
  if (eleccion >= 1 && eleccion <= productos.length) {
    carrito.push(productos[eleccion - 1]);
    total += precios[eleccion - 1];
    alert(`${productos[eleccion - 1]} agregado al carrito.`);
  } else {
    alert("Opción no válida.");
  }
}

//ciclos
function iniciarSimulador() {
  alert("¡Bienvenido a cine max!");
  let continuar = true;

  while (continuar) {
    mostrarProductos();
    agregarAlCarrito();
    continuar = confirm("¿Deseas agregar otra entrada?");
  }

  alert(`Tu compra final es:\n${carrito.join(", ")}\nTotal a pagar: $${total}`);
  console.log("Compra realizada:", carrito, "Total:", total);
}

iniciarSimulador();