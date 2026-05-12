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