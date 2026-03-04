const form = document.querySelector("#from-register-pro");
const btnForm = document.querySelector("#from-register-pro button");
const productSelect = document.querySelector("#productos-select");
const precioInput = document.querySelector("#precio-pro");
const stockInput = document.querySelector("#form6Example6");
const descripcionInput = document.querySelector("#form6Example7");
const imagePreview = document.querySelector("#imagen-pro");

if (form) {
    form.addEventListener("submit", handleCreateProducto);
}

if (btnForm) {
    btnForm.addEventListener("click", handleCreateProducto);
}

async function handleCreateProducto(event) {
    if (event) event.preventDefault();

    const nombre = (productSelect && productSelect.value || "").trim();
    const descripcion = (descripcionInput && descripcionInput.value || "").trim();
    const precio = Number((precioInput && precioInput.value || "0").trim());
    const stock = Number((stockInput && stockInput.value || "0").trim());
    const imagen = imagePreview && imagePreview.src ? imagePreview.src.trim() : "";

    if (!nombre || nombre === "none" || !precio || stock < 0 || Number.isNaN(precio) || Number.isNaN(stock)) {
        alert("Completa nombre, precio y stock con valores validos");
        return;
    }

    try {
        if (btnForm) btnForm.classList.add("disabled");

        await apiRequest("/productos", {
            method: "POST",
            body: JSON.stringify({
                nombre,
                descripcion,
                precio,
                stock,
                imagen,
            }),
        });

        alert("Producto creado con exito");
        form.reset();
    } catch (error) {
        alert(error.message);
    } finally {
        if (btnForm) btnForm.classList.remove("disabled");
    }
}