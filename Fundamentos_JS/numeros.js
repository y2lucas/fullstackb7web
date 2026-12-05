function calcularDesconto(precoTexto,percentual){
    let numero = parseFloat(precoTexto);
    let desconto = (percentual / 100) * numero;
    let final = numero - desconto;
    return final.toFixed(2)
}


console.log(calcularDesconto("15", 10));