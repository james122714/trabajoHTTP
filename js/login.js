const AUTH_API_BASE_URL = "http://localhost:8000/api";

const loginForm = document.querySelector("form.user");
const inputUsuario = document.querySelector("#exampleInputEmail");
const inputContrasena = document.querySelector("#exampleInputPassword");
const customCheck = document.querySelector("#customCheck");
const btnLogin = document.querySelector("#btnLogin");

function showMessage(message, type) {
    const oldAlert = document.querySelector("#auth-message");
    if (oldAlert) oldAlert.remove();

    const alert = document.createElement("div");
    alert.id = "auth-message";
    alert.className = `alert alert-${type} mt-3`;
    alert.textContent = message;

    if (loginForm) {
        loginForm.prepend(alert);
    }
}

async function loginUsuario(usuario, contrasena) {
    const response = await fetch(`${AUTH_API_BASE_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ usuario, contrasena }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const errorMessage = data.message || "No fue posible iniciar sesion";
        throw new Error(errorMessage);
    }

    return data;
}

function guardarSesion(userData) {
    const rememberMe = customCheck && customCheck.checked;
    const userString = JSON.stringify(userData);

    if (rememberMe) {
        localStorage.setItem("userFound", userString);
        localStorage.setItem("usuarioLogueado", "true");
        sessionStorage.removeItem("userFound");
        sessionStorage.removeItem("autenticado");
        return;
    }

    sessionStorage.setItem("userFound", userString);
    sessionStorage.setItem("autenticado", "true");
    localStorage.removeItem("userFound");
    localStorage.removeItem("usuarioLogueado");
}

async function handleLogin(event) {
    if (event) event.preventDefault();

    const usuario = (inputUsuario && inputUsuario.value || "").trim();
    const contrasena = (inputContrasena && inputContrasena.value || "").trim();

    if (!usuario || !contrasena) {
        showMessage("Usuario y contrasena son requeridos", "warning");
        return;
    }

    try {
        if (btnLogin) btnLogin.classList.add("disabled");
        const userData = await loginUsuario(usuario, contrasena);
        guardarSesion(userData);
        window.location.href = "index.html";
    } catch (error) {
        showMessage(error.message, "danger");
    } finally {
        if (btnLogin) btnLogin.classList.remove("disabled");
    }
}

if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
}

if (btnLogin) {
    btnLogin.addEventListener("click", handleLogin);
}