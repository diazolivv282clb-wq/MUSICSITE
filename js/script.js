let carrito = [];
let total = 0;

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre: nombre, precio: precio });
    total += precio;
    document.getElementById("contador").innerText = carrito.length;
    alert("Agregaste \"" + nombre + "\" al carrito.");
}

function verCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    if (carrito.length === 0) {
        lista.innerHTML = "<li>Tu carrito está vacío.</li>";
    } else {
        carrito.forEach((producto, index) => {
            const item = document.createElement("li");
            item.innerHTML = `
                <span>${producto.nombre} - $${producto.precio.toLocaleString()} MXN</span>
                <button onclick="eliminarProducto(${index})" style="color:#dc2626; border:none; background:none; font-weight:bold; cursor:pointer;">Quitar</button>
            `;
            lista.appendChild(item);
        });
    }

    document.getElementById("total-precio").innerText = total.toLocaleString();
    document.getElementById("modal-carrito").style.display = "block";
}

function eliminarProducto(indice) {
    total -= carrito[indice].precio;
    carrito.splice(indice, 1);
    document.getElementById("contador").innerText = carrito.length;
    verCarrito();
}

function cerrarCarrito() {
    document.getElementById("modal-carrito").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("modal-carrito");
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("Agrega al menos un instrumento antes de finalizar.");
        return;
    }

    alert("¡Gracias por tu compra en chords-MUSIC! Total: $" + total.toLocaleString() + " MXN");
    carrito = [];
    total = 0;
    document.getElementById("contador").innerText = 0;
    cerrarCarrito();
}

function enviarFormulario(event) {
    event.preventDefault();
    alert("¡Gracias por escribir a chords-MUSIC! Te responderemos pronto.");
    event.target.reset();
}