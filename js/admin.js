document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Iconos
    lucide.createIcons();

    // --- NAVEGACIÓN SPA DEL ADMIN ---
    const navLinks = document.querySelectorAll('.admin-nav-link');
    const sections = document.querySelectorAll('.admin-section');

    function navigateAdmin(targetId) {
        // Ocultar todas las secciones
        sections.forEach(sec => {
            sec.classList.add('hidden');
            sec.classList.remove('active');
        });

        // Mostrar la nueva
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.remove('hidden');
            // Timeout pequeño para la animación (opcional, si hay animaciones CSS)
            setTimeout(() => targetSection.classList.add('active'), 10);
        }

        // Actualizar estilos del menú
        navLinks.forEach(link => {
            if (link.dataset.target === targetId) {
                link.classList.add('text-sky-400', 'bg-sky-500/10');
                link.classList.remove('text-slate-400', 'hover:bg-slate-800', 'hover:text-white');
            } else {
                link.classList.remove('text-sky-400', 'bg-sky-500/10');
                link.classList.add('text-slate-400', 'hover:bg-slate-800', 'hover:text-white');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateAdmin(link.dataset.target);
        });
    });

    // --- SISTEMA DE NOTIFICACIONES (TOAST) ---
    const toast = document.getElementById('toast-admin');
    const toastMsg = document.getElementById('toast-msg');

    function showToast(message) {
        toastMsg.textContent = message;
        toast.classList.remove('translate-y-20', 'opacity-0');

        setTimeout(() => {
            toast.classList.add('translate-y-20', 'opacity-0');
        }, 3500);
    }

    // --- GESTIÓN DE PRODUCTOS (DEMO) ---
    const adminProducts = [
        { id: 1, name: 'Pantalla iPhone 13 Pro (Demo)', cat: 'Pantallas', price: 850000 },
        { id: 2, name: 'Batería S22 Ultra (Demo)', cat: 'Baterías', price: 120000 },
        { id: 3, name: 'Cargador Original 20W (Demo)', cat: 'Cargadores', price: 45000 }
    ];

    const formProducto = document.getElementById('form-producto');
    const tableProductos = document.getElementById('lista-productos-admin');

    function renderAdminProducts() {
        if (!tableProductos) return;
        tableProductos.innerHTML = adminProducts.map(p => `
            <tr class="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors">
                <td class="p-4 text-white font-medium">${p.name}</td>
                <td class="p-4 text-sky-400 text-sm">${p.cat}</td>
                <td class="p-4 text-rose-400 font-bold">$${p.price.toLocaleString()}</td>
                <td class="p-4 text-right">
                    <button class="text-slate-400 hover:text-sky-400 p-2" title="Editar"><i data-lucide="edit" class="w-4 h-4"></i></button>
                    <button class="text-slate-400 hover:text-rose-500 p-2" title="Eliminar"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </td>
            </tr>
        `).join('');
        lucide.createIcons();
    }

    if (formProducto) {
        formProducto.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('prod-nombre').value;
            const cat = document.getElementById('prod-cat').value;
            const price = parseInt(document.getElementById('prod-precio').value);

            adminProducts.unshift({ id: Date.now(), name, cat, price });
            renderAdminProducts();
            formProducto.reset();
            showToast('Producto guardado correctamente.');
        });
        renderAdminProducts(); // Render inicial
    }

    // --- GESTIÓN DE PUBLICACIONES (RESTA Y DEMO DE REDES SOCIALES) ---
    const formPublicacion = document.getElementById('form-publicacion');
    const listaPubs = document.getElementById('lista-publicaciones');

    if (formPublicacion) {
        formPublicacion.addEventListener('submit', (e) => {
            e.preventDefault();

            const titulo = document.getElementById('pub-titulo').value;
            // Checks de publicación
            const blog = document.getElementById('check-blog').checked;
            const fb = document.getElementById('check-fb').checked;
            const ig = document.getElementById('check-ig').checked;

            if (!blog && !fb && !ig) {
                alert("Debes seleccionar al menos un destino para publicar (Blog, FB o IG).");
                return;
            }

            // Construir mensaje de éxito visual (DEMO FUNCIONAL)
            let destinos = [];
            let iconTags = '';

            if (blog) {
                destinos.push('Blog');
                iconTags += `<i data-lucide="layout" class="w-4 h-4 text-sky-400 inline"></i> `;
            }
            if (fb) {
                destinos.push('Facebook');
                iconTags += `<i data-lucide="facebook" class="w-4 h-4 text-blue-500 inline"></i> `;
            }
            if (ig) {
                destinos.push('Instagram');
                iconTags += `<i data-lucide="instagram" class="w-4 h-4 text-pink-500 inline"></i> `;
            }

            const mensajeSimulado = `[DEMO] Publicado exitosamente en: ${destinos.join(', ')}`;

            // Mostrar Toast
            showToast(mensajeSimulado);

            // Agregar al historial de la vista Admin (Limpiar estado vacío primero)
            if (listaPubs.innerHTML.includes('No hay publicaciones')) {
                listaPubs.innerHTML = '';
            }

            const pubEl = document.createElement('div');
            pubEl.className = 'bg-slate-800 p-4 rounded-xl flex justify-between items-center';
            pubEl.innerHTML = `
                <div>
                    <h4 class="font-bold text-white mb-1">${titulo}</h4>
                    <div class="text-xs text-slate-400 flex items-center gap-2">
                        Enviado a: <span class="flex gap-2">${iconTags}</span>
                    </div>
                </div>
                <div class="text-xs text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-700">
                    Justo ahora
                </div>
            `;

            // Insertar al inicio
            listaPubs.insertBefore(pubEl, listaPubs.firstChild);
            lucide.createIcons();

            // Limpiar formulario
            formPublicacion.reset();
        });
    }

});
