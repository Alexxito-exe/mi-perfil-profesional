document.addEventListener("DOMContentLoaded", function(){

    const formulario = document.getElementById("formulario-contacto");
    const mensajeFormulario = document.getElementById("mensaje-formulario");

    if(formulario){

        formulario.addEventListener("submit", function(evento){

            evento.preventDefault();

            mensajeFormulario.textContent = "Mensaje enviado correctamente.";
            mensajeFormulario.style.color = "#00e5ff";

            formulario.reset();

        });

    }

    const modal = document.getElementById("modal-certificado");
    const imagenModal = document.getElementById("imagen-modal");
    const cerrarModal = document.querySelector(".cerrar-modal");
    const certificados = document.querySelectorAll(".certificado-img");

    certificados.forEach(function(certificado){

        certificado.addEventListener("click", function(){

            modal.style.display = "flex";
            imagenModal.src = this.src;

        });

    });

    if(cerrarModal){

        cerrarModal.addEventListener("click", function(){

            modal.style.display = "none";

        });

    }

    if(modal){

        modal.addEventListener("click", function(evento){

            if(evento.target === modal){

                modal.style.display = "none";

            }

        });

    }

});