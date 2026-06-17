const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const edad = Number(document.getElementById("edad").value);
    const pais = document.getElementById("pais").value;
    const terminos = document.getElementById("terminos").checked;

    let mensajes = [];

    if(nombre.length < 5){
        mensajes.push("El nombre debe tener al menos 5 caracteres.");
    }

    if(!email.includes("@") || !email.includes(".")){
        mensajes.push("Ingrese un email válido.");
    }

    if(edad < 18 || edad > 60){
        mensajes.push("La edad debe estar entre 18 y 60 años.");
    }

    if(pais === ""){
        mensajes.push("Debe seleccionar un país.");
    }

    if(!terminos){
        mensajes.push("Debe aceptar los términos y condiciones.");
    }

    if(mensajes.length > 0){

        e.preventDefault();

        alert(mensajes.join("\n"));

    }

});