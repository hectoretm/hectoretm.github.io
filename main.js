// --- 1. LÓGICA DEL MODAL DE PRODUCTOS ---
const tarjetas = document.querySelectorAll('.tarjeta');
const modal = document.getElementById('modalProducto');
const modalImg = document.getElementById('modalImg');
const modalTitulo = document.getElementById('modalTitulo');
const modalDescripcion = document.getElementById('modalDescripcion');
const btnCerrar = document.getElementById('cerrarModal');

tarjetas.forEach(tarjeta => {
  tarjeta.addEventListener('click', () => {
    const img = tarjeta.querySelector('img');
    const titulo = tarjeta.querySelector('figcaption').textContent;
    const descripcion = tarjeta.getAttribute('data-descripcion') || 'Sin descripción disponible.';

    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalTitulo.textContent = titulo;
    modalDescripcion.textContent = descripcion;

    modal.classList.add('activo');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function cerrarModalProducto() {
  modal.classList.remove('activo');
  modal.setAttribute('aria-hidden', 'true');
}

btnCerrar.addEventListener('click', cerrarModalProducto);

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    cerrarModalProducto();
  }
});

// --- 2. LÓGICA DEL ANUNCIO DE BIENVENIDA ---
const modalBienvenida = document.getElementById('modalBienvenida');
const btnCerrarBienvenida = document.getElementById('cerrarBienvenida');
const btnEntrar = document.getElementById('btnEntrar');

function cerrarAnuncioBienvenida() {
  modalBienvenida.classList.remove('activo');
  modalBienvenida.setAttribute('aria-hidden', 'true');
}

btnCerrarBienvenida.addEventListener('click', cerrarAnuncioBienvenida);
btnEntrar.addEventListener('click', cerrarAnuncioBienvenida);

modalBienvenida.addEventListener('click', (e) => {
  if (e.target === modalBienvenida) {
    cerrarAnuncioBienvenida();
  }
});

// Cerrar cualquier ventana con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modal.classList.contains('activo')) cerrarModalProducto();
    if (modalBienvenida.classList.contains('activo')) cerrarAnuncioBienvenida();
  }
});

// --- 3. MODO OSCURO Y CAMBIO DE ICONO SOL / LUNA ---
const btnTema = document.getElementById('btnTema');
const iconoTema = document.getElementById('iconoTema');

btnTema.addEventListener('click', () => {
  document.body.classList.toggle('modo-oscuro');

  if (document.body.classList.contains('modo-oscuro')) {
    iconoTema.classList.remove('fa-sun');
    iconoTema.classList.add('fa-moon');
  } else {
    iconoTema.classList.remove('fa-moon');
    iconoTema.classList.add('fa-sun');
  }
});

// --- 4. BOTÓN VOLVER ARRIBA ---
const btnSubir = document.getElementById('btnSubir');
const barraSuperior = document.querySelector('.barra');

window.addEventListener('scroll', () => {
  const limiteSuperior = barraSuperior ? barraSuperior.offsetHeight + 40 : 120;

  if (window.scrollY > limiteSuperior) {
    btnSubir.classList.add('visible');
  } else {
    btnSubir.classList.remove('visible');
  }
});

btnSubir.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});