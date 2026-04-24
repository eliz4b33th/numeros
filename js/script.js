function generar(){
    return Math.floor(Math.random()* 50)
}

function disparadorUsuario(){
    let numeroUsuario = generar()
    let numeroPc = generar()
    document.getElementById("marcadorUsuario").innerHTML = numeroUsuario
    document.getElementById("marcadorPc").innerHTML = numeroPc

    if(numeroUsuario > numeroPc){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} "Ganaste" ${numeroPc}`
    } else if(numeroPc > numeroUsuario){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} "Perdiste" ${numeroPc}`
    } else {
        document.getElementById("resultado").innerHTML = `${numeroUsuario} "Empate"  ${numeroPc}`
    }

    }
 
function disparadorPc(){
    let numeroUsuario= generar(disparadorUsuario())
    let numeroPc = generar()
    document.getElementById("marcadorUsuario").innerHTML = numeroUsuario
    document.getElementById("marcadorPc").innerHTML = numeroPc

    if(numeroUsuario > numeroPc){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} "Ganaste" ${numeroPc}`
    } else if(numeroPc > numeroUsuario){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} "Perdiste" ${numeroPc}`
    } else {
        document.getElementById("resultado").innerHTML = `${numeroUsuario} "Empate"  ${numeroPc}`
    }

}