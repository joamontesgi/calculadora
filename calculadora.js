function sumar() {
    var a1 = document.getElementById("a1").value;
    var a2 = document.getElementById("a2").value;
    var operacion = document.getElementById("operacion").value;
    a1 = parseInt(a1);
    a2 = parseInt(a2);
    let resultado;
    switch (operacion) {
        case "+":
            resultado = a1 + a2;
            break;
        case "-":
            resultado = a1 - a2;
            break;
        case "*":
            resultado = a1 * a2;
            break;
        case "/":
            resultado = a1 / a2;
            break;
        default:
            resultado = "Opción no válida";
    }
    alert(resultado);
}

function validar_password(){
    var pass = document.getElementById("pass").value;
    var verificar = document.getElementById("verificar");
    if(pass.length>8){
        verificar.classList.add("bien")
    }else{
        verificar.classList.add("mal")
    }
}