
document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slide");

    if (slides.length === 0) {
        console.error("No se encontraron imágenes en el carrusel.");
        return;
    }

    let indiceActual = 0;
    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === 0);
    });

    function cambiarImagen() {

        slides[indiceActual].classList.remove("active");

        indiceActual = (indiceActual + 1) % slides.length;

        slides[indiceActual].classList.add("active");

    }
    setInterval(cambiarImagen, 3000);

});

document.addEventListener('DOMContentLoaded', () => {

  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    let currentIndex = 0;

    setInterval(() => {
      slides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('active');
    }, 5000);
  }

  const instSlides = document.querySelectorAll('.inst-slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (instSlides.length > 0 && prevBtn && nextBtn) {
    let instIndex = 0;

    function mostrarInstalacion(index) {
      instSlides[instIndex].classList.remove('active');
      instIndex = (index + instSlides.length) % instSlides.length;
      instSlides[instIndex].classList.add('active');
    }

    nextBtn.addEventListener('click', () => {
      mostrarInstalacion(instIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
      mostrarInstalacion(instIndex - 1);
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const botonesAgregar = document.querySelectorAll('.btn-agregar');
  const iconoCarrito = document.getElementById('icono-carrito');
  const contadorCarrito = document.getElementById('contador-carrito');

  function actualizarContador() {
    const carrito = JSON.parse(localStorage.getItem('apexCarrito')) || [];
    if (contadorCarrito) contadorCarrito.textContent = carrito.length;
  }

  actualizarContador();

  botonesAgregar.forEach((boton) => {
    boton.addEventListener('click', (e) => {
      const botonActual = e.currentTarget;
      const tarjeta = botonActual.closest('.vehiculo-card');

      if (!tarjeta) return;

      const vehiculo = {
        imagen: tarjeta.querySelector('img')?.getAttribute('src') || '',
        precio: tarjeta.querySelector('h2')?.textContent.trim() || '',
        modelo: tarjeta.querySelector('h3')?.textContent.trim() || '',
        detalles: tarjeta.querySelector('.detalles')?.innerHTML || ''
      };

      const carrito = JSON.parse(localStorage.getItem('apexCarrito')) || [];
      carrito.push(vehiculo);
      localStorage.setItem('apexCarrito', JSON.stringify(carrito));

      actualizarContador();

      if (iconoCarrito) {
        iconoCarrito.classList.remove('brincar');
        void iconoCarrito.offsetWidth;
        iconoCarrito.classList.add('brincar');
      }
    });
  });
});
