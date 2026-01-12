let nome = document.getElementById("campo-nome");

//nome =  <input id="campo-nome" name="campo-nome" type="text">

let span = document.querySelector("#mensagem");

console.log(nome);

function enviar(){
    
    if(nome && span){
        alert(`Olá, ${nome.value}, formulário enviado com sucesso!`)
        span.innerHTML="Sucesso!"
    }
}



