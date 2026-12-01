
// PRODUCTOS DE EJEMPLO
// Después podrás cambiar nombres y precios por los reales.

const productos = [
    {
        nombre: "Cuaderno",
        categoria: "escolares",
        precio: "Consultar precio",
        icono: "📓"
    },
    {
        nombre: "Lápices",
        categoria: "escolares",
        precio: "Consultar precio",
        icono: "✏️"
    },
    {
        nombre: "Plumas",
        categoria: "oficina",
        precio: "Consultar precio",
        icono: "🖊️"
    },
    {
        nombre: "Hojas blancas",
        categoria: "oficina",
        precio: "Consultar precio",
        icono: "📄"
    },
    {
        nombre: "Limpiapipas",
        categoria: "manualidades",
        precio: "Consultar precio",
        icono: "🧶"
    },
    {
        nombre: "Bolas de unicel",
        categoria: "manualidades",
        precio: "Consultar precio",
        icono: "⚪"
    },
    {
        nombre: "Juguetes",
        categoria: "novedades",
        precio: "Consultar precio",
        icono: "🧸"
    }
];

// MOSTRAR Y OCULTAR SECCIONES
function mostrarSeccion(nombre) {
    const secciones = document.querySelectorAll(".seccion");

    secciones.forEach(seccion => {
        seccion.style.display = "none";
    });

    const seleccionada = document.getElementById(nombre);

    if (seleccionada) {
        seleccionada.style.display = "block";
    }

    if (nombre === "catalogo") {
        mostrarProductos();
    }
}

// MOSTRAR PRODUCTOS
function mostrarProductos(categoria = "todos", busqueda = "") {
    const contenedor = document.getElementById("lista-productos");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    const encontrados = productos.filter(producto => {
        const coincideCategoria =
            categoria === "todos" || producto.categoria === categoria;

        const coincideBusqueda =
            producto.nombre.toLowerCase().includes(busqueda.toLowerCase());

        return coincideCategoria && coincideBusqueda;
    });

    if (encontrados.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron productos.</p>";
        return;
    }

    encontrados.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-producto";

        tarjeta.innerHTML = `
            <div class="producto-icono">${producto.icono}</div>
            <h3>${producto.nombre}</h3>
            <p>${producto.precio}</p>
        `;

        contenedor.appendChild(tarjeta);
    });
}

// FILTRAR POR CATEGORÍA
function filtrarCategoria(categoria) {
    const buscador = document.getElementById("buscador");
    const texto = buscador ? buscador.value : "";

    mostrarProductos(categoria, texto);
}

// BUSCADOR
document.addEventListener("DOMContentLoaded", () => {
    const buscador = document.getElementById("buscador");

    if (buscador) {
        buscador.addEventListener("input", () => {
            mostrarProductos("todos", buscador.value);
        });
    }

    mostrarProductos();
});
