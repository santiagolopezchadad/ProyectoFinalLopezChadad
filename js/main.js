let carritoCompras = [];
let listaProductos = [];

const URL = "./data/productos.json";

// Obtener productos (estilo profe)
function obtenerProductos() {
  fetch(URL)
    .then(response => response.json())
    .then(data => {
      listaProductos = data;
      renderProductos(listaProductos);
    })
    .catch(err => console.log("ERROR DETECTADO", err))
    .finally(() => console.log("peticion finalizada"));
}

// Renderizar productos
function renderProductos(lista) {
  const contenedor = document.getElementById("productos");

  contenedor.innerHTML = "";

  lista.forEach(producto => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-3";

    card.innerHTML = `
      <div class="card p-3 shadow">
        <span class="badge bg-dark mb-2">Oferta</span>
        <h5>${producto.nombre}</h5>
        <h6 class="text-muted">Producto ferretería</h6>
        <p>Precio: $${producto.precio}</p>
        <button class="btn btn-primary" onclick="agregarAlCarrito(${producto.id})">
          Agregar
        </button>
      </div>
    `;

    contenedor.appendChild(card);
  });
}

// Agregar al carrito
function agregarAlCarrito(id) {
  const producto = listaProductos.find(prod => prod.id === id);
  carritoCompras.push(producto);
  actualizarCarrito();
}

// Actualizar carrito
function actualizarCarrito() {
  const lista = document.getElementById("carrito");
  const total = document.getElementById("total");

  lista.innerHTML = "";

  carritoCompras.forEach(producto => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${producto.nombre} - $${producto.precio}`;
    lista.appendChild(li);
  });

  const totalFinal = carritoCompras.reduce((acc, prod) => acc + prod.precio, 0);
  total.textContent = totalFinal;
}

// Finalizar compra
document.getElementById("finalizarCompra").addEventListener("click", () => {
  if (carritoCompras.length === 0) {
    Swal.fire("El carrito está vacío");
    return;
  }

  Swal.fire({
    title: "Compra realizada 🛒",
    text: "Gracias por confiar en Bigornia",
    icon: "success"
  });

  carritoCompras = [];
  actualizarCarrito();
});


obtenerProductos();