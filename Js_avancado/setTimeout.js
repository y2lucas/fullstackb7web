function showWarning(text){
    let avisoelement = document.querySelector('.aviso')
    avisoelement.innerText = text
    avisoelement.style.display = 'block'

    setTimeout(()=>{
        avisoelement.style.display = 'none'
    },3000)

}

document.querySelector('button').addEventListener('click', ()=>{
    showWarning('Conteúdo apareceu com sucesso!')
})