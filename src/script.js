// --- 1. Tema claro / oscuro persistente ---
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("vercel-test-theme") || "dark";

function aplicarTema(tema) {
  htmlEl.setAttribute("data-theme", tema);
  themeToggle.textContent = tema === "dark" ? "Modo claro" : "Modo oscuro";
  localStorage.setItem("vercel-test-theme", tema);
}

aplicarTema(savedTheme);

themeToggle.addEventListener("click", () => {
  const siguiente = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  aplicarTema(siguiente);
});

// --- 2. Datos del entorno en tiempo real ---
function actualizarEntorno() {
  document.getElementById("env-host").textContent = window.location.host || "Archivo local";
  document.getElementById("env-protocol").textContent = window.location.protocol;
  document.getElementById("env-res").textContent = `${window.innerWidth} × ${window.innerHeight}`;
  document.getElementById("env-time").textContent = new Date().toLocaleTimeString();
}

actualizarEntorno();
setInterval(actualizarEntorno, 1000);
window.addEventListener("resize", actualizarEntorno);

// --- 3. Prueba de Fetch API ---
const btnFetch = document.getElementById("btn-fetch");
const fetchResult = document.getElementById("fetch-result");

btnFetch.addEventListener("click", async () => {
  fetchResult.textContent = "Consultando API...";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    fetchResult.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    fetchResult.textContent = `Error en la petición: ${err.message}`;
  }
});

// --- 4. Checklist con localStorage ---
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("vercel-test-todos")) || [
  { text: "Verificar que style.css cargue en Vercel", done: true },
  { text: "Probar petición Fetch desde HTTPS", done: false },
];

function guardarYRenderizar() {
  localStorage.setItem("vercel-test-todos", JSON.stringify(todos));
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.done ? "done" : ""}`;

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => {
      todos[index].done = checkbox.checked;
      guardarYRenderizar();
    });

    const span = document.createElement("span");
    span.textContent = todo.text;

    const btnDelete = document.createElement("button");
    btnDelete.className = "btn-delete";
    btnDelete.type = "button";
    btnDelete.textContent = "Eliminar";
    btnDelete.addEventListener("click", () => {
      todos.splice(index, 1);
      guardarYRenderizar();
    });

    label.append(checkbox, span);
    li.append(label, btnDelete);
    todoList.appendChild(li);
  });
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  todoInput.value = "";
  guardarYRenderizar();
});

guardarYRenderizar();