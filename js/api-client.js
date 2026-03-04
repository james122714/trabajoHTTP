const API_BASE_URL = "http://localhost:8000/api";

function getLoggedUser() {
    return JSON.parse(localStorage.getItem("userFound")) || JSON.parse(sessionStorage.getItem("userFound")) || null;
}

function getAuthHeaders() {
    const user = getLoggedUser();
    const headers = {
        "Content-Type": "application/json",
    };

    if (!user) return headers;

    // Compatibilidad con distintos esquemas de middleware en backend.
    if (user.token) headers.Authorization = `Bearer ${user.token}`;
    if (user.id) {
        headers["x-user-id"] = String(user.id);
        headers["x-usuario-id"] = String(user.id);
    }
    if (user.usuario) headers["x-usuario"] = user.usuario;
    if (user.rol) {
        headers["x-user-rol"] = user.rol;
        headers["x-rol"] = user.rol;
    }

    return headers;
}

async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
            ...getAuthHeaders(),
            ...(options.headers || {}),
        },
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const error = new Error(data.message || "Error en la peticion");
        error.status = response.status;
        throw error;
    }

    return data;
}