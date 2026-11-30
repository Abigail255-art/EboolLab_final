const STORAGE_KEY = 'ebooklab_carrito_v1';

const ICONOS_MEJORADOS = {
    bienestar: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
            <defs>
                <linearGradient id="gradBienestar" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#2dd4bf"/>
                    <stop offset="100%" stop-color="#0d9488"/>
                </linearGradient>
            </defs>
            <path d="M40 66C23 55 15 43 15 31a13 13 0 0 1 25-4.5A13 13 0 0 1 65 31c0 12-8 24-25 35z" fill="url(#gradBienestar)" stroke="#134e4a" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M40 53V34M40 44c-6-2-9-6-9-11 5 0 9 3 9 11zM40 40c6-2 9-6 9-11-5 0-9 3-9 11z" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="59" cy="21" r="4" fill="#fef08a" stroke="#134e4a" stroke-width="1.8"/>
        </svg>
    `,
    freelance: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
            <defs>
                <linearGradient id="gradFreelance" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#818cf8"/>
                    <stop offset="100%" stop-color="#4f46e5"/>
                </linearGradient>
            </defs>
            <rect x="14" y="18" width="52" height="36" rx="6" fill="url(#gradFreelance)" stroke="#1e1b4b" stroke-width="2.4"/>
            <rect x="19" y="23" width="42" height="25" rx="3" fill="#ffffff"/>
            <path d="M10 58h60l-3 5H13l-3-5z" fill="#c7d2fe" stroke="#1e1b4b" stroke-width="2.2" stroke-linejoin="round"/>
            <polyline points="26,41 35,33 43,39 54,28" fill="none" stroke="#4338ca" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="47,28 54,28 54,35" fill="none" stroke="#4338ca" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="58" cy="54" r="9" fill="#fde047" stroke="#1e1b4b" stroke-width="2"/>
            <text x="58" y="57.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e1b4b">$</text>
        </svg>
    `,
    habitos: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
            <defs>
                <linearGradient id="gradHabitos" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fbbf24"/>
                    <stop offset="100%" stop-color="#d97706"/>
                </linearGradient>
            </defs>
            <circle cx="38" cy="42" r="21" fill="#fffbeb" stroke="#78350f" stroke-width="2.4"/>
            <circle cx="38" cy="42" r="16" fill="none" stroke="url(#gradHabitos)" stroke-width="3.2" stroke-dasharray="76 18" stroke-linecap="round"/>
            <path d="M38 32v11l7 4" fill="none" stroke="#78350f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="38" cy="42" r="2.8" fill="#d97706"/>
            <path d="M56 17l2.2 4.5L63 23.7l-4.8 2.2L56 30.4l-2.2-4.5L49 23.7l4.8-2.2z" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
    `,
    finanzas: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
            <defs>
                <linearGradient id="gradFinanzas" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#34d399"/>
                    <stop offset="100%" stop-color="#059669"/>
                </linearGradient>
            </defs>
            <rect x="13" y="25" width="54" height="34" rx="7" fill="url(#gradFinanzas)" stroke="#064e3b" stroke-width="2.4"/>
            <path d="M51 35h16v14H51a7 7 0 0 1 0-14z" fill="#ecfdf5" stroke="#064e3b" stroke-width="2.2"/>
            <circle cx="56" cy="42" r="3" fill="#059669"/>
            <circle cx="28" cy="20" r="8" fill="#fde047" stroke="#064e3b" stroke-width="2"/>
            <text x="28" y="23.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#064e3b">$</text>
        </svg>
    `,
    estudio: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
            <defs>
                <linearGradient id="gradEstudio" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#e879f9"/>
                    <stop offset="100%" stop-color="#9333ea"/>
                </linearGradient>
            </defs>
            <path d="M16 34c7-2 16 0 24 4 8-4 17-6 24-4v28c-7-2-16 0-24 4-8-4-17-6-24-4V34z" fill="#ffffff" stroke="#3b0764" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M40 38v28M23 43h10M23 50h8M47 43h10M47 50h8" fill="none" stroke="#9333ea" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M40 13a8 8 0 0 1 4 15v4h-8v-4a8 8 0 0 1 4-15z" fill="url(#gradEstudio)" stroke="#3b0764" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M40 8v2M27 14l2 1.5M53 14l-2 1.5" stroke="#9333ea" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
    `,
    ia: `
        <svg viewBox="0 0 80 80" aria-hidden="true">
            <defs>
                <linearGradient id="gradIA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#38bdf8"/>
                    <stop offset="100%" stop-color="#0284c7"/>
                </linearGradient>
            </defs>
            <rect x="22" y="24" width="36" height="34" rx="9" fill="url(#gradIA)" stroke="#0c4a6e" stroke-width="2.4"/>
            <path d="M40 14v10M35 14h10" stroke="#0c4a6e" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="33" cy="39" r="3.5" fill="#ffffff"/>
            <circle cx="47" cy="39" r="3.5" fill="#ffffff"/>
            <path d="M32 49h16" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M62 17l2.5 5.5L70 25l-5.5 2.5L62 33l-2.5-5.5L54 25l5.5-2.5z" fill="#fde047" stroke="#0c4a6e" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
    `
};

const EBOOKS_EBOOKLAB = [
    {
        id: 'ebook-antidieta',
        titulo: 'El Manual Antidieta',
        bajada: 'Saná tu intestino, recuperá vitalidad, comé comida real.',
        descripcion: 'Saná tu intestino, recuperá vitalidad y comé comida real sin contar calorías. Incluye regla del plato y plan de 21 días.',
        precio: 4800,
        categoria: 'Bienestar',
        colorFondo: '#dff2ec',
        ilustracion: ICONOS_MEJORADOS.bienestar
    },
    {
        id: 'ebook-freelance',
        titulo: 'Freelance sin vueltas',
        bajada: 'Convertí tus habilidades en servicios, conseguí clientes.',
        descripcion: 'Guía práctica para convertir tus habilidades en servicios, armar tu portfolio, definir tarifas y conseguir clientes.',
        precio: 5500,
        categoria: 'Freelance',
        colorFondo: '#dfe5f7',
        ilustracion: ICONOS_MEJORADOS.freelance
    },
    {
        id: 'ebook-habitos',
        titulo: 'Hábitos Que Permanecen',
        bajada: 'Construí rutinas duraderas, lográ constancia flexible.',
        descripcion: 'Construí hábitos duraderos con bloques de tiempo, constancia flexible y un plan práctico de 30 días.',
        precio: 4600,
        categoria: 'Hábitos',
        colorFondo: '#f5ebd1',
        ilustracion: ICONOS_MEJORADOS.habitos
    },
    {
        id: 'ebook-finanzas',
        titulo: 'Ordená tus Finanzas desde Cero',
        bajada: 'Organizá ingresos y gastos, armá tu presupuesto.',
        descripcion: 'Organizá ingresos y gastos, armá tu presupuesto, ahorrá por objetivos y cuidá tu seguridad digital.',
        precio: 5200,
        categoria: 'Finanzas',
        colorFondo: '#dcf2e4',
        ilustracion: ICONOS_MEJORADOS.finanzas
    },
    {
        id: 'ebook-estudiar-mejor',
        titulo: 'Estudiar Mejor',
        bajada: 'Guía Práctica Para Aprender Sin Agotarse',
        descripcion: 'Práctica de recuperación, repetición espaciada, flashcards, hojas de ruta para exámenes y plan de 30 días.',
        precio: 4900,
        categoria: 'Estudio',
        colorFondo: '#f4e1f5',
        ilustracion: ICONOS_MEJORADOS.estudio
    },
    {
        id: 'ebook-herramientas-ia',
        titulo: 'Guía Práctica de IA & Digital',
        bajada: 'Herramientas e Inteligencia Artificial',
        descripcion: 'Productividad diaria, almacenamiento en la nube, prompts reutilizables, seguridad digital y plan de 4 semanas.',
        precio: 5800,
        categoria: 'IA & Digital',
        colorFondo: '#dcedfa',
        ilustracion: ICONOS_MEJORADOS.ia
    }
];

const contenedorProductos = document.getElementById('contenedor-productos');
const estadoApi = document.getElementById('estado-api');
const contadorCarrito = document.getElementById('contador-carrito');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const btnVaciarCarrito = document.getElementById('btn-vaciar-carrito');
const btnFinalizarCompra = document.getElementById('btn-finalizar-compra');
const mensajeCompra = document.getElementById('mensaje-compra');
const formularioContacto = document.getElementById('formulario-contacto');
const mensajeFormulario = document.getElementById('mensaje-formulario');

const catalogoProductos = [...EBOOKS_EBOOKLAB];
let carrito = obtenerCarritoGuardado();

function obtenerCarritoGuardado() {
    try {
        const datos = localStorage.getItem(STORAGE_KEY);
        return datos ? JSON.parse(datos) : [];
    } catch {
        return [];
    }
}

function guardarCarrito() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

function cargarProductos() {
    renderizarProductos(catalogoProductos);
    estadoApi.textContent = `${catalogoProductos.length} ebooks disponibles`;
}

function renderizarProductos(productos) {
    contenedorProductos.innerHTML = '';

    productos.forEach((producto) => {
        const article = document.createElement('article');
        article.className = 'card';

        const portada = document.createElement('div');
        portada.className = 'portada-editorial';
        portada.style.setProperty('--portada-bg', producto.colorFondo);

        const badge = document.createElement('span');
        badge.className = 'portada-badge';
        badge.textContent = producto.categoria;

        const tituloGrande = document.createElement('div');
        tituloGrande.className = 'portada-titulo-grande';
        tituloGrande.textContent = producto.titulo;

        const bajada = document.createElement('p');
        bajada.className = 'portada-bajada';
        bajada.textContent = producto.bajada;

        const ilustracion = document.createElement('div');
        ilustracion.className = 'portada-ilustracion';
        ilustracion.innerHTML = producto.ilustracion;

        portada.append(badge, tituloGrande, bajada, ilustracion);

        const contenido = document.createElement('div');
        contenido.className = 'card-contenido';

        const titulo = document.createElement('h3');
        titulo.textContent = producto.titulo;

        const descripcion = document.createElement('p');
        descripcion.textContent = producto.descripcion;

        const precio = document.createElement('div');
        precio.className = 'card-precio';
        precio.textContent = `$${producto.precio.toLocaleString('es-AR')}`;

        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'boton-card';
        boton.textContent = 'Agregar al carrito';
        boton.addEventListener('click', () => agregarAlCarrito(producto.id));

        contenido.append(titulo, descripcion, precio, boton);
        article.append(portada, contenido);
        contenedorProductos.appendChild(article);
    });
}

function agregarAlCarrito(idProducto) {
    const producto = catalogoProductos.find((item) => item.id === idProducto);
    if (!producto) return;

    const existente = carrito.find((item) => item.id === idProducto);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({
            id: producto.id,
            titulo: producto.titulo,
            precio: producto.precio,
            categoria: producto.categoria,
            cantidad: 1
        });
    }

    mensajeCompra.innerHTML = '';
    guardarCarrito();
    renderizarCarrito();
    mostrarNotificacion(`"${producto.titulo}" agregado al carrito`);
}

function cambiarCantidad(idProducto, delta) {
    const item = carrito.find((entry) => entry.id === idProducto);
    if (!item) return;

    item.cantidad += delta;
    if (item.cantidad <= 0) {
        eliminarDelCarrito(idProducto);
        return;
    }

    guardarCarrito();
    renderizarCarrito();
}

function eliminarDelCarrito(idProducto) {
    carrito = carrito.filter((item) => item.id !== idProducto);
    guardarCarrito();
    renderizarCarrito();
}

function renderizarCarrito() {
    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contadorCarrito.textContent = String(totalUnidades);

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="text-muted m-0">Tu carrito está vacío.</p>';
        totalCarrito.textContent = '0.00';
        return;
    }

    listaCarrito.innerHTML = '';
    let sumaTotal = 0;

    carrito.forEach((item) => {
        const subtotal = item.precio * item.cantidad;
        sumaTotal += subtotal;

        const fila = document.createElement('div');
        fila.className = 'item-carrito';

        const textos = document.createElement('div');
        const nombre = document.createElement('div');
        nombre.className = 'fw-semibold';
        nombre.textContent = item.titulo;

        const detalle = document.createElement('div');
        detalle.className = 'text-muted small';
        detalle.textContent = `$${item.precio.toLocaleString('es-AR')} c/u · Subtotal: $${subtotal.toLocaleString('es-AR')}`;

        textos.append(nombre, detalle);

        const controles = document.createElement('div');
        controles.className = 'controles-cantidad';

        const btnMenos = document.createElement('button');
        btnMenos.type = 'button';
        btnMenos.className = 'btn btn-outline-secondary btn-sm';
        btnMenos.textContent = '-';
        btnMenos.setAttribute('aria-label', `Disminuir cantidad de ${item.titulo}`);
        btnMenos.addEventListener('click', () => cambiarCantidad(item.id, -1));

        const cantidadSpan = document.createElement('span');
        cantidadSpan.className = 'px-2 fw-semibold';
        cantidadSpan.textContent = String(item.cantidad);

        const btnMas = document.createElement('button');
        btnMas.type = 'button';
        btnMas.className = 'btn btn-outline-secondary btn-sm';
        btnMas.textContent = '+';
        btnMas.setAttribute('aria-label', `Aumentar cantidad de ${item.titulo}`);
        btnMas.addEventListener('click', () => cambiarCantidad(item.id, 1));

        const btnEliminar = document.createElement('button');
        btnEliminar.type = 'button';
        btnEliminar.className = 'btn btn-outline-danger btn-sm ms-2';
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.setAttribute('aria-label', `Eliminar ${item.titulo} del carrito`);
        btnEliminar.addEventListener('click', () => eliminarDelCarrito(item.id));

        controles.append(btnMenos, cantidadSpan, btnMas, btnEliminar);
        fila.append(textos, controles);
        listaCarrito.appendChild(fila);
    });

    totalCarrito.textContent = sumaTotal.toLocaleString('es-AR', { minimumFractionDigits: 2 });
}

function mostrarNotificacion(texto) {
    let toast = document.querySelector('.toast-carrito');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast-carrito';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }

    toast.textContent = texto;
    toast.classList.add('visible');

    clearTimeout(toast.timeoutId);
    toast.timeoutId = setTimeout(() => {
        toast.classList.remove('visible');
    }, 2200);
}

btnVaciarCarrito.addEventListener('click', () => {
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
    mensajeCompra.innerHTML = '';
});

btnFinalizarCompra.addEventListener('click', () => {
    if (carrito.length === 0) {
        mensajeCompra.innerHTML = '<div class="alert alert-warning mb-0">Agregá al menos un ebook antes de simular la compra.</div>';
        return;
    }

    const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
    mensajeCompra.innerHTML = `
        <div class="alert alert-success mb-0">
            ¡Compra simulada con éxito por <strong>$${total.toLocaleString('es-AR')}</strong>! Gracias por tu pedido.
        </div>
    `;
});

function validarEmail(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim());
}

formularioContacto.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const inputNombre = document.getElementById('nombre');
    const inputEmail = document.getElementById('email');
    const inputMensaje = document.getElementById('mensaje');

    const errorNombre = document.getElementById('error-nombre');
    const errorEmail = document.getElementById('error-email');
    const errorMensaje = document.getElementById('error-mensaje');

    const nombreValido = inputNombre.value.trim().length >= 2;
    const emailValido = validarEmail(inputEmail.value);
    const mensajeValido = inputMensaje.value.trim().length >= 5;

    inputNombre.classList.toggle('input-invalido', !nombreValido);
    inputEmail.classList.toggle('input-invalido', !emailValido);
    inputMensaje.classList.toggle('input-invalido', !mensajeValido);

    errorNombre.textContent = nombreValido ? '' : 'Ingresá tu nombre.';
    errorEmail.textContent = emailValido ? '' : 'Ingresá un correo válido.';
    errorMensaje.textContent = mensajeValido ? '' : 'Escribí un mensaje más largo.';

    if (!nombreValido || !emailValido || !mensajeValido) {
        mensajeFormulario.style.color = '#dc2626';
        mensajeFormulario.textContent = 'Revisá los campos indicados.';
        return;
    }

    try {
        mensajeFormulario.style.color = '#52525b';
        mensajeFormulario.textContent = 'Enviando...';

        const respuesta = await fetch(formularioContacto.action, {
            method: 'POST',
            body: new FormData(formularioContacto),
            headers: { Accept: 'application/json' }
        });

        if (respuesta.ok) {
            formularioContacto.reset();
            mensajeFormulario.style.color = '#0d9488';
            mensajeFormulario.textContent = '¡Mensaje enviado! Gracias por escribir.';
        } else {
            throw new Error('Error en Formspree');
        }
    } catch {
        mensajeFormulario.style.color = '#dc2626';
        mensajeFormulario.textContent = 'No se pudo enviar. Intentá de nuevo.';
    }
});

renderizarCarrito();
cargarProductos();
