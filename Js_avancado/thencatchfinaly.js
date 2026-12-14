function darCerto(){
    let promessa = new Promise((resolve, reject) =>{
        setTimeout(()=>{
          resolve("Deu certo")
        },4000)
    })
    return promessa
}

darCerto()

    .then((data)=>{
    console.log("Opa deu certo");
    console.log(data);
})

    .catch((reason)=>{
    console.log(reason);
})

    .finally(()=>{
        console.log("Finalmente acabou");
    })