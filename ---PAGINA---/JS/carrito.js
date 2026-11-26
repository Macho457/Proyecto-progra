document.addEventListener('DOMContentLoaded', () => {
  const listaCarrito = document.getElementById('lista-carrito');
  const formVenta = document.getElementById('form-venta');
  const cvvInput = document.getElementById('cvv');
  const tarjetaInput = document.getElementById('tarjeta');

  if (cvvInput) {
    cvvInput.addEventListener('input', () => {
      cvvInput.value = cvvInput.value.replace(/\D/g, '');
    });
  }

  if (tarjetaInput) {
    tarjetaInput.addEventListener('input', () => {
      tarjetaInput.value = tarjetaInput.value.replace(/\D/g, '');
    });
  }

  function renderizarCarrito() {
    const carrito = JSON.parse(localStorage.getItem('apexCarrito')) || [];
    listaCarrito.innerHTML = '';

    // =========================================================================
    // ZONA EDITABLE: QUÉ SE MUESTRA CUANDO NO HAY NADA EN EL CARRITO
    // =========================================================================
    if (carrito.length === 0) {
      listaCarrito.innerHTML = `
        <div class="carrito-vacio">
          <h3>Tu carrito está vacío</h3>
          <p>Aún no has seleccionado ningún vehículo de Apex Motors.</p>
          <br>
          <a href="productos.html" style="color: #d9232e; font-weight: bold;">
            Ir a vehículos
          </a>
        </div>
      `;
      return;
    }
    // =========================================================================

    carrito.forEach((auto, index) => {
      const card = document.createElement('div');
      card.classList.add('item-carrito-card');

      card.innerHTML = `
        <img src="${auto.imagen}" alt="${auto.modelo}">
        <p class="precio">${auto.precio}</p>
        <p class="modelo">${auto.modelo}</p>
        <div class="detalles">${auto.detalles}</div>
        <button type="button" class="btn-quitar" data-index="${index}">QUITAR</button>
      `;

      listaCarrito.appendChild(card);
    });

    document.querySelectorAll('.btn-quitar').forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.getAttribute('data-index'));
        carrito.splice(index, 1);
        localStorage.setItem('apexCarrito', JSON.stringify(carrito));
        renderizarCarrito();
      });
    });
  }

  formVenta.addEventListener('submit', (e) => {
    e.preventDefault();
    const carrito = JSON.parse(localStorage.getItem('apexCarrito')) || [];

    if (carrito.length == 0) {
      alert('No tienes vehículos en el carrito para comprar.');
      return;
    }

    alert('¡Compra realizada con éxito en Apex Motors!');
    localStorage.removeItem('apexCarrito');
    formVenta.reset();
    renderizarCarrito();
  });

  renderizarCarrito();
});