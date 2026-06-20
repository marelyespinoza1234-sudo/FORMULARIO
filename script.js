const formulario = document.getElementById("miFormulario");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let mensaje = document.getElementById("mensaje");

    if(nombre==="" || correo==="" || telefono===""){
        mensaje.style.color="red";
        mensaje.textContent="Todos los campos son obligatorios.";
        return;
    }

    let correoValido=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!correoValido.test(correo)){
        mensaje.style.color="red";
        mensaje.textContent="Ingrese un correo válido.";
        return;
    }

    let telefonoValido=/^[0-9]{9}$/;

    if(!telefonoValido.test(telefono)){
        mensaje.style.color="red";
        mensaje.textContent="El teléfono debe tener exactamente 9 dígitos.";
        return;
    }

    mensaje.style.color="green";
    mensaje.textContent="Formulario enviado correctamente.";

    formulario.reset();

});