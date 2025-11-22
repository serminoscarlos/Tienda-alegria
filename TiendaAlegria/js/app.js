
// Obtiene el carrito de localStorage
const carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Selecciona el elemento del carrito
const productosCarritoElement = document.getElementById('productos-carrito');
const totalCarritoElement = document.getElementById('total-carrito');
const vaciarCarritoButton = document.getElementById('vaciar-carrito');
const finalizarCompraButton = document.getElementById('finalizar-compra');

// Función para mostrar los productos del carrito
function mostrarCarrito() {
  productosCarritoElement.innerHTML = '';
  let total = 0;
  carrito.forEach((producto, index) => {
    const productoElement = document.createElement('tr');
    productoElement.innerHTML = `
      <td><img src="${producto.imagen}" alt="${producto.nombre}" width="50"></td>
      <td>${producto.nombre}</td>
      <td>${producto.precio}</td>
      <td>${producto.cantidad}</td>
      <td>${producto.precio * producto.cantidad}</td>
    `;
    productosCarritoElement.appendChild(productoElement);
    total += producto.precio * producto.cantidad;
  });
  totalCarritoElement.innerText = `Total: ${total}`;
}

// Llama a la función para mostrar el carrito
mostrarCarrito();

// Evento para vaciar el carrito
vaciarCarcarritoButton.addEventListener('click', () => {
  localStorage.removeItem('carrito');
  carrito.length = 0;
  mostrarCarrito();
});

