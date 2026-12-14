let botao = document.querySelector('button')
let numero = 10

botao.addEventListener('click',()=>{
    botao.setAttribute('disabled','disabled')

   let timer = setInterval(() => {
        if(numero >=1){
            numero --
        }else{
            clearInterval(timer)
        }
         botao.innerText =`Reenviar código em ${numero}`
    }, 1000);
   
})