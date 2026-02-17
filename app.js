"use strict";

// URL base de la API
const USERS_URL = "https://jsonplaceholder.typicode.com/users";

// Elementos del DOM
const btnXhr = document.getElementById("cargar-xhr");
const btnFetch = document.getElementById("cargar-fetch");
const resultado = document.getElementById("resultado");

// Mensajes de estado
function setLoading(mensaje) {
  resultado.innerHTML = `<p>${mensaje}</p>`;
}

function setError(mensaje) {
  resultado.innerHTML = `<p style="color:red;">${mensaje}</p>`;
}

// Render común para XHR y Fetch
function renderizarUsuarios(usuarios) {
  if (!Array.isArray(usuarios)) {
    setError("Formato de datos inválido. Intenta nuevamente.");
    return;
  }

  resultado.innerHTML = "";

  if (usuarios.length === 0) {
    resultado.innerHTML = "<p>No hay usuarios para mostrar.</p>";
    return;
  }

  const lista = document.createElement("ul");

  usuarios.forEach((usuario) => {
    const item = document.createElement("li");

    const nombre = document.createElement("h4");
    nombre.textContent = usuario.name || "Sin nombre";

    const email = document.createElement("p");
    email.textContent = `Email: ${usuario.email || "No disponible"}`;

    const telefono = document.createElement("p");
    telefono.textContent = `Teléfono: ${usuario.phone || "No disponible"}`;

    const website = document.createElement("p");
    website.textContent = `Sitio web: ${usuario.website || "No disponible"}`;

    item.appendChild(nombre);
    item.appendChild(email);
    item.appendChild(telefono);
    item.appendChild(website);

    lista.appendChild(item);
  });

  resultado.appendChild(lista);
}

// Parte 1: solicitud con XMLHttpRequest
if (btnXhr) {
  btnXhr.addEventListener("click", () => {
    setLoading("Cargando usuarios (XHR)...");

    const xhr = new XMLHttpRequest();
    xhr.open("GET", USERS_URL, true);

    xhr.onload = function () {
      if (xhr.status === 200) {
        try {
          const data = JSON.parse(xhr.responseText);
          renderizarUsuarios(data);
        } catch (error) {
          console.error("Error parseando respuesta XHR:", error);
          setError("No se pudieron cargar los usuarios (XHR). Intenta nuevamente.");
        }
      } else {
        console.error("XHR status:", xhr.status, xhr.responseText);
        setError("No se pudieron cargar los usuarios (XHR). Intenta nuevamente.");
      }
    };

    xhr.onerror = function () {
      console.error("Error de red XHR");
      setError("Error de red al cargar usuarios (XHR). Revisa tu conexión.");
    };

    xhr.send();
  });
}

// Parte 2: solicitud con Fetch API
if (btnFetch) {
  btnFetch.addEventListener("click", () => {
    setLoading("Cargando usuarios (Fetch)...");

    fetch(USERS_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        renderizarUsuarios(data);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        setError("No se pudieron cargar los usuarios (Fetch). Intenta nuevamente.");
      });
  });
}
