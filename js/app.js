// SALUDO DINÁMICO

const saludo = document.getElementById("saludo");

const hora = new Date().getHours();

if(hora < 12){
    saludo.textContent = "Buenos días";
}
else if(hora < 20){
    saludo.textContent = "Buenas tardes";
}
else{
    saludo.textContent = "Buenas noches";
}


// LOGIN

function login(){

    const usuario =
        document.getElementById("usuario").value;

    if(usuario === ""){
        alert("Introduce un usuario");
        return;
    }

    localStorage.setItem(
        "usuario",
        usuario
    );

    mostrarSesion();
}


// LOGOUT

function logout(){

    localStorage.removeItem("usuario");

    mostrarSesion();
}


// MOSTRAR ESTADO

function mostrarSesion(){

    const usuario =
        localStorage.getItem("usuario");

    const estado =
        document.getElementById("estadoSesion");

    if(usuario){
        estado.textContent =
            `Sesión iniciada como ${usuario}`;
    }
    else{
        estado.textContent =
            "No has iniciado sesión.";
    }

}

mostrarSesion();


// FORMULARIO

document
.getElementById("formulario")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Formulario enviado correctamente"
    );

    this.reset();

});