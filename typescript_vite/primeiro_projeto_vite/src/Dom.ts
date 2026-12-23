document.querySelector<HTMLInputElement>("#nome")?.addEventListener('keyup',(event:KeyboardEvent) =>{
    console.log(event.key)
})