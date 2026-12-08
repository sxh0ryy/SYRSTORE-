// =====================================
// SYR STORE - CARRITO DE COMPRAS
// =====================================

// CARGAR CARRITO
let carrito = JSON.parse(
    localStorage.getItem("carritoSYR")
) || [];


// GUARDAR CARRITO
function guardarCarrito() {

    localStorage.setItem(
        "carritoSYR",
        JSON.stringify(carrito)
    );

}


// =====================================
// AGREGAR PRODUCTOS
// =====================================

function agregarProducto(nombre, precio) {

    let producto = carrito.find(
        elemento => elemento.nombre === nombre
    );

    if (producto) {

        producto.cantidad++;

    } else {

        carrito.push({
            nombre: nombre,
            precio: Number(precio),
            cantidad: 1
        });

    }

    guardarCarrito();
    mostrarCarrito();

    alert(nombre + " agregado al carrito.");

}


// =====================================
// MOSTRAR CARRITO
// =====================================

function mostrarCarrito() {

    let lista = document.getElementById("listaCarrito");
    let totalElemento = document.getElementById("total");

    if (!lista || !totalElemento) return;

    lista.innerHTML = "";

    let total = 0;

    if (carrito.length === 0) {

        lista.innerHTML = "<p>Tu carrito esta vacio.</p>";

    }

    carrito.forEach((producto, indice) => {

        let subtotal = producto.precio * producto.cantidad;

        total += subtotal;

        lista.innerHTML += `

            <div class="item-carrito">

                <span>
                    ${producto.nombre}
                    x ${producto.cantidad}
                </span>

                <span>
                    $${subtotal.toFixed(2)} MXN
                </span>

                <button onclick="cambiarCantidad(${indice}, -1)">
                    -
                </button>

                <button onclick="cambiarCantidad(${indice}, 1)">
                    +
                </button>

                <button onclick="eliminarProducto(${indice})">
                    Eliminar
                </button>

            </div>

        `;

    });

    totalElemento.textContent = total.toFixed(2);

    calcularCambio();

}


// =====================================
// CAMBIAR CANTIDAD
// =====================================

function cambiarCantidad(indice, cambio) {

    if (!carrito[indice]) return;

    carrito[indice].cantidad += cambio;

    if (carrito[indice].cantidad <= 0) {

        carrito.splice(indice, 1);

    }

    guardarCarrito();
    mostrarCarrito();

}


// =====================================
// ELIMINAR PRODUCTO
// =====================================

function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    guardarCarrito();
    mostrarCarrito();

}


// =====================================
// OBTENER TOTAL
// =====================================

function obtenerTotal() {

    return carrito.reduce((suma, producto) => {

        return suma + producto.precio * producto.cantidad;

    }, 0);

}


// =====================================
// CAMBIAR METODO DE PAGO
// =====================================

function cambiarMetodoPago() {

    let metodo = document.getElementById("metodoPago");

    let efectivo = document.getElementById("pagoEfectivo");

    if (!metodo || !efectivo) return;

    efectivo.style.display =
        metodo.value === "Efectivo" ? "block" : "none";

    let dinero = document.getElementById("dineroRecibido");

    if (dinero) dinero.value = "";

    let cambio = document.getElementById("cambio");

    if (cambio) cambio.textContent = "0.00";

}


// =====================================
// CALCULAR CAMBIO
// =====================================

function calcularCambio() {

    let dinero = document.getElementById("dineroRecibido");

    let cambioElemento = document.getElementById("cambio");

    if (!dinero || !cambioElemento) return;

    let recibido = Number(dinero.value);

    let total = obtenerTotal();

    if (dinero.value === "" || recibido < 0) {

        cambioElemento.textContent = "0.00";

    } else if (recibido < total) {

        cambioElemento.textContent = "Dinero insuficiente";

    } else {

        cambioElemento.textContent =
            "$" + (recibido - total).toFixed(2);

    }

}


// =====================================
// FINALIZAR COMPRA
// =====================================

function finalizarCompra() {

    if (carrito.length === 0) {

        alert("Tu carrito esta vacio.");

        return;

    }

    let metodoElemento = document.getElementById("metodoPago");

    if (!metodoElemento || !metodoElemento.value) {

        alert("Selecciona un metodo de pago.");

        return;

    }

    let metodo = metodoElemento.value;

    let total = obtenerTotal();

    let recibido = 0;

    let cambio = 0;


    // VALIDAR EFECTIVO

    if (metodo === "Efectivo") {

        let dinero = document.getElementById("dineroRecibido");

        if (!dinero || dinero.value === "") {

            alert("Ingresa el dinero recibido.");

            return;

        }

        recibido = Number(dinero.value);

        if (!Number.isFinite(recibido) || recibido < total || recibido < 0) {

            alert("El dinero recibido es insuficiente.");

            return;

        }

        cambio = recibido - total;

    }


    // GENERAR TICKET

    let ticket = document.getElementById("ticket");

    if (!ticket) return;

    let contenido = `

        <div class="ticket">

            <h2>SYR STORE</h2>

            <p>Gracias por tu compra</p>

            <hr>

            <p>Fecha: ${new Date().toLocaleString("es-MX")}</p>

            <p>Metodo de pago: ${metodo}</p>

            <hr>

            <h3>Productos</h3>

    `;


    carrito.forEach(producto => {

        let subtotal = producto.precio * producto.cantidad;

        contenido += `

            <p>
                ${producto.nombre}
                x ${producto.cantidad}
                <br>
                $${subtotal.toFixed(2)} MXN
            </p>

        `;

    });


    contenido += `

            <hr>

            <h3>Total: $${total.toFixed(2)} MXN</h3>

    `;


    if (metodo === "Efectivo") {

        contenido += `

            <p>Dinero recibido: $${recibido.toFixed(2)} MXN</p>

            <p>Cambio: $${cambio.toFixed(2)} MXN</p>

        `;

    }


    contenido += `

            <hr>

            <p>¡Gracias por comprar en SYR STORE!</p>

        </div>

    `;


    ticket.innerHTML = contenido;

    ticket.style.display = "block";

    ticket.scrollIntoView({
        behavior: "smooth"
    });

}


// =====================================
// IMPRIMIR TICKET
// =====================================

function imprimirTicket() {

    let ticket = document.getElementById("ticket");

    if (!ticket || ticket.innerHTML.trim() === "") {

        alert("Primero realiza una compra.");

        return;

    }

    window.print();

}


// =====================================
// INICIAR CARRITO
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    mostrarCarrito();

    cambiarMetodoPago();

});