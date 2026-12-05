function Limpar(email){
    let emailLimpo = email.trim().toLowerCase()
    return emailLimpo;
}

let email = "           Lucas@ndasdkashd2        "
console.log(Limpar(email));