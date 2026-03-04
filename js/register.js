const AUTH_API_BASE_URL = "http://localhost:8000/api";
const REGISTER_ENDPOINTS = ["/register"];

const registerForm = document.querySelector("form.user");
const firstName = document.querySelector("#exampleFirstName");
const lastName = document.querySelector("#exampleLastName");
const inputUsuario = document.querySelector("#exampleInputEmail");
const inputContrasena = document.querySelector("#exampleInputPassword");
const inputRepeatPassword = document.querySelector("#exampleRepeatPassword");
const btnRegisterAccount = document.querySelector("#exampleRegisterAccount");

function showMessage(message, type) {
    const oldAlert = document.querySelector("#register-message");
    if (oldAlert) oldAlert.remove();

    const alert = document.createElement("div");
    alert.id = "register-message";
    alert.className = `alert alert-${type} mt-3`;
    alert.textContent = message;

    if (registerForm) {
        registerForm.prepend(alert);
    }
}

async function registrarUsuario(payload) {
    let lastError = "No fue posible registrar usuario";

    for (const endpoint of REGISTER_ENDPOINTS) {
        const response = await fetch(`${AUTH_API_BASE_URL}${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const data = await response.json().catch(() => ({}));
        if (response.ok) {
            return data;
        }

        if (response.status === 404) {
            lastError = `Ruta no encontrada: ${endpoint}`;
            continue;
        }

        lastError = data.message || `No fue posible registrar en ${endpoint}`;
        throw new Error(lastError);
    }

    throw new Error(lastError);
}

async function handleRegister(event) {
    if (event) event.preventDefault();

    const nombres = (firstName && firstName.value || "").trim();
    const apellidos = (lastName && lastName.value || "").trim();
    const usuario = (inputUsuario && inputUsuario.value || "").trim();
    const contrasena = (inputContrasena && inputContrasena.value || "").trim();
    const repeatPassword = (inputRepeatPassword && inputRepeatPassword.value || "").trim();

    if (!usuario || !contrasena || !repeatPassword) {
        showMessage("Completa usuario, contrasena y repeticion de contrasena", "warning");
        return;
    }

    if (contrasena !== repeatPassword) {
        showMessage("Las contrasenas no coinciden", "warning");
        return;
    }

    try {
        if (btnRegisterAccount) btnRegisterAccount.classList.add("disabled");

        await registrarUsuario({
            nombres,
            apellidos,
            usuario,
            contrasena,
            email: usuario,
            password: contrasena,
            rol: "usuario",
        });

        showMessage("Registro exitoso. Redirigiendo al login...", "success");
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    } catch (error) {
        showMessage(error.message, "danger");
    } finally {
        if (btnRegisterAccount) btnRegisterAccount.classList.remove("disabled");
    }
}

if (registerForm) {
    registerForm.addEventListener("submit", handleRegister);
}

if (btnRegisterAccount) {
    btnRegisterAccount.addEventListener("click", handleRegister);
}