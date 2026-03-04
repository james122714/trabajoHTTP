const searchInput = document.querySelector("#input-search");
const bodyTable = document.querySelector("#tabla-pro tbody");

document.addEventListener("DOMContentLoaded", () => {
    getProducts();
});

if (searchInput) {
    searchInput.addEventListener("input", async () => {
        const q = searchInput.value.trim();
        if (!q) {
            await getProducts();
            return;
        }
        await searchProducts(q);
    });
}

async function getProducts() {
    try {
        const data = await apiRequest("/productos", { method: "GET" });
        renderProducts(Array.isArray(data) ? data : []);
    } catch (error) {
        renderError(error.message);
    }
}

async function searchProducts(q) {
    try {
        const data = await apiRequest(`/productos/buscar?q=${encodeURIComponent(q)}`, { method: "GET" });
        renderProducts(Array.isArray(data) ? data : []);
    } catch (error) {
        renderError(error.message);
    }
}

function renderProducts(products) {
    if (!bodyTable) return;

    bodyTable.innerHTML = "";
    if (!products.length) {
        bodyTable.innerHTML = '<tr><td colspan="7" class="text-center">No hay productos para mostrar</td></tr>';
        return;
    }

    bodyTable.innerHTML = products
        .map((product) => {
            const imageCell = product.imagen
                ? `<img src="${product.imagen}" alt="${product.nombre}" style="width:48px;height:48px;object-fit:cover;border-radius:8px;">`
                : "-";

            return `
            <tr>
                <td>${product.id}</td>
                <td>${product.nombre || "-"}</td>
                <td>${product.descripcion || "-"}</td>
                <td>${product.precio ?? "-"}</td>
                <td>${product.stock ?? "-"}</td>
                <td>${imageCell}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary mr-1" onclick="Editar(${product.id})">Editar</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="Eliminar(${product.id})">Eliminar</button>
                </td>
            </tr>`;
        })
        .join("");
}

function renderError(message) {
    if (!bodyTable) return;
    bodyTable.innerHTML = `<tr><td colspan="7" class="text-center text-danger">${message}</td></tr>`;
}

async function Editar(id) {
    try {
        const producto = await apiRequest(`/productos/${id}`, { method: "GET" });

        const nombre = prompt("Nombre:", producto.nombre || "");
        if (nombre === null) return;
        const descripcion = prompt("Descripcion:", producto.descripcion || "");
        if (descripcion === null) return;
        const precio = prompt("Precio:", producto.precio ?? "");
        if (precio === null) return;
        const stock = prompt("Stock:", producto.stock ?? "");
        if (stock === null) return;
        const imagen = prompt("URL de imagen:", producto.imagen || "");
        if (imagen === null) return;

        await apiRequest(`/productos/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                precio: Number(precio),
                stock: Number(stock),
                imagen: imagen.trim(),
            }),
        });

        await getProducts();
    } catch (error) {
        alert(error.message);
    }
}

async function Eliminar(id) {
    const confirmDelete = confirm(`Seguro que quieres eliminar el producto #${id}?`);
    if (!confirmDelete) return;

    try {
        await apiRequest(`/productos/${id}`, { method: "DELETE" });
        await getProducts();
    } catch (error) {
        alert(error.message);
    }
}