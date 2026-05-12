function saludar() {
  // Obtener el valor del input
  let nombre = document.getElementById("nombre").value;
  // Validar si el usuario escribió algo
  if (nombre === "") {
    document.getElementById("resultado").innerText = "Por favor, ingresa tu nombre.";
  } else {
    document.getElementById("resultado").innerText = "Hola " + nombre + ", bienvenido al sistema.";
  }
}
function validarCorreo() {
    let correo = document.getElementById("correo").value;
    if (correo === "") {
        document.getElementById("mensajeCorreo").innerText = "Debe ingresar un correo.";
    } else {
        document.getElementById("mensajeCorreo").innerText = "Correo registrado correctamente.";
    }
}
function saludar() {
    let nombre = document.getElementById("nombre").value.trim();
    let resultadoDiv = document.getElementById("resultado");
    
    // Validación 1: campo vacío
    if (nombre === "") {
        resultadoDiv.innerText = "⚠️ Por favor, ingresa tu nombre.";
        resultadoDiv.style.backgroundColor = "#ffcccc";
        return;
    }
    
    // Validación 2: que no contenga números
    let tieneNumeros = /\d/.test(nombre);
    if (tieneNumeros) {
        resultadoDiv.innerText = "❌ El nombre no debe contener números.";
        resultadoDiv.style.backgroundColor = "#ffcccc";
        return;
    }
    
    // Validación 3: longitud mínima
    if (nombre.length < 3) {
        resultadoDiv.innerText = "📛 El nombre debe tener al menos 3 caracteres.";
        resultadoDiv.style.backgroundColor = "#ffcccc";
        return;
    }
    
    // Si todo está bien
    resultadoDiv.innerText = "🎉 Hola " + nombre + ", bienvenido al sistema evolucionado.";
    resultadoDiv.style.backgroundColor = "#ccffcc";
    
    // Efecto adicional: cambiar fondo del container temporalmente
    let container = document.querySelector('.container');
    container.style.transition = "background 0.5s";
    container.style.backgroundColor = "#e0f7fa";
    setTimeout(() => {
        container.style.backgroundColor = "";
    }, 500);
    
    // Limpiar el campo después de saludar (opcional)
    document.getElementById("nombre").value = "";
}
let contadorSaludos = 0;

// Función para actualizar el contador en pantalla
function actualizarContador() {
    document.getElementById("contador").innerText = contadorSaludos;
}

function saludar() {
    let nombre = document.getElementById("nombre").value.trim();
    let resultadoDiv = document.getElementById("resultado");
    
    // Validaciones
    if (nombre === "") {
        resultadoDiv.innerText = "⚠️ Por favor, ingresa tu nombre.";
        resultadoDiv.style.backgroundColor = "#ffcccc";
        return;
    }
    
    if (/\d/.test(nombre)) {
        resultadoDiv.innerText = "❌ El nombre no debe contener números.";
        resultadoDiv.style.backgroundColor = "#ffcccc";
        return;
    }
    
    if (nombre.length < 3) {
        resultadoDiv.innerText = "📛 El nombre debe tener al menos 3 caracteres.";
        resultadoDiv.style.backgroundColor = "#ffcccc";
        return;
    }
    
    // Saludo exitoso
    contadorSaludos++;
    actualizarContador();
    
    resultadoDiv.innerText = "🎉 Hola " + nombre + ", bienvenido al sistema evolucionado. ¡Has saludado " + contadorSaludos + " veces!";
    resultadoDiv.style.backgroundColor = "#ccffcc";
    
    // Efecto en el container
    let container = document.querySelector('.container');
    container.style.transition = "background 0.5s";
    container.style.backgroundColor = "#e0f7fa";
    setTimeout(() => {
        container.style.backgroundColor = "";
    }, 500);
    
    document.getElementById("nombre").value = "";
}

// Función para reiniciar contador
function reiniciarContador() {
    contadorSaludos = 0;
    actualizarContador();
    let resultadoDiv = document.getElementById("resultado");
    resultadoDiv.innerText = "Contador reiniciado.";
    resultadoDiv.style.backgroundColor = "#ffffcc";
    setTimeout(() => {
        if (resultadoDiv.innerText === "Contador reiniciado.") resultadoDiv.innerText = "";
    }, 1500);
}

// Toggle modo oscuro/claro
let darkMode = false;
function toggleTema() {
    const body = document.body;
    const container = document.querySelector('.container');
    const btnTema = document.getElementById('temaBtn');
    if (!darkMode) {
        body.style.backgroundColor = "#1e1e2f";
        body.style.background = "#1e1e2f";
        container.style.backgroundColor = "#2d2d3a";
        container.style.boxShadow = "0 20px 40px rgba(0,0,0,0.5)";
        container.style.color = "#eee";
        btnTema.innerHTML = "☀️ Modo Claro";
        btnTema.style.background = "#ffc107";
        darkMode = true;
    } else {
        body.style.backgroundColor = "";
        body.style.background = "";
        container.style.backgroundColor = "white";
        container.style.boxShadow = "";
        container.style.color = "";
        btnTema.innerHTML = "🌙 Modo Oscuro";
        btnTema.style.background = "#333";
        darkMode = false;
    }
}

// Asignar eventos después de cargar el DOM
document.addEventListener('DOMContentLoaded', function() {
    actualizarContador();
    document.getElementById('reiniciarBtn').addEventListener('click', reiniciarContador);
    document.getElementById('temaBtn').addEventListener('click', toggleTema);
});