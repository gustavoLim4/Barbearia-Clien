

const forms = document.querySelector("#formulario");

forms.addEventListener("submit", function (e) {
  e.preventDefault();

  const nomeInput = document.querySelector("#nome").value;
  const emailInput = document.querySelector("#email").value;
  const messagemInput = document.querySelector("#messagem").value;
  const messagemformulario = document.querySelector(".messagem-formulario");

  if (nomeInput && emailInput && messagemInput) {
    messagemformulario.innerHTML = "✅ Mensagem Enviada";
    messagemformulario.style.display = "block";
    console.log(
      `✅ Mensagem enivada :\n\nNome : ${nomeInput}\nE-mail : ${emailInput}\nMensagem : ${messagemInput}`
    );
  } 
  
  else {
    messagemformulario.innerHTML = "❌ Preecha todos os campos";
    messagemformulario.style.display = "block";
    return;
  }
  
  setTimeout(() => {
    messagemformulario.style.display = "none";
  }, 3000);

  forms.reset();
});


const swiper = new Swiper(".swiper", {
  slidesPerView: 3.4, // quantos aparecem na tela
  spaceBetween: 20, // espaçamento
  grabCursor: true, // cursor de "pegar"
});