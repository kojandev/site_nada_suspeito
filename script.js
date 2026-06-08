const correctPassword = "exodia23231323nuncavaidescobrirrrrrrrrrrrrrrrrrrrrrrrrrrrroieee123xs232ff09iksa";

// Array de mensagens de erro (pode adicionar quantas quiser)
const errorMessages = [
  "Whooopsyy UwU vose erroh kk temta dinovoh 😅",
  "slk se fosse louça ja tava limpo né  😅",
  "vose ta inshok carai nao conhece nois????",
  "ta passando fome fia? bora acerta ai o bagui 👀",
  "serio? vc digitou isso? era mo obvio q vc ia escrever isso pensa fdp",
  "mds do ceu kkkkkk cara sério sai paga 500tão no pix ai q eu falo a senha",
  "vish essa foi quase, vi aqui nas linhas de código que você acertou boas letras, tenta dnv",
  "✨✨✨ ADVINHA????? EU MENTI VC ERROU FEIO DNVV ✨✨✨",
  "CARA DESISTE LOGO VOCÊ NAO VAI ACERTAR (NESSE MOMENTO VC DEVE TÁ FALANDO COM A VOZ DE PIDONA E EU VOU RESISTIRRRRRRR ✨✨✨✨✨✨✨",
  "Whooopsyy UwU vose erroh kk temta dinovoh(dinovoh part.2)🔥🔥🔥👌😒",
  "vamos lá, errou 1😍😘💕",
  "vamos lá, errou 2 *cara de sigma* 🗿🗿🗿🗿🗿",
  "vamos lá, errou 3 miriã 0 x 12 nini🤣🤣",
  "vamos lá, errou 4, tenta mais uma vez vai que vai 🤣🤣ps: não vai🤣🤣",
  "vamos lá, errou 5, é, não foi!!! bora desistir?😃😀😄😁🤣🙂😊🥲🤗😺😹🙋🎉",
  "CHEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAA PARA DE TENTAR PORRA VAI CAIR O SITE👺💢 😖😤😡😾🙍",
  "mano é sério q eu to perdendo meu tempo escrevendo essas paradas que vc nem vai ler?🤔🤔",
  "Você sabia que se você apertar f5 você pode acessar a senha do site burlando ele?🤔🤔🤔",
  "Espero que não tenha apertado F5!🎉",
  "cansei part4",
  "cansei part5",
  "cansei part6",
];

let messageIndex = 0;   // Para controlar a ordem

function checkPassword() {
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  error.textContent = ""; 

  if (password === correctPassword) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("main-screen").style.display = "block";
  } else {
    // Mostra mensagem em ordem (cíclico)
    error.textContent = errorMessages[messageIndex];
    
    // Avança para a próxima mensagem
    messageIndex = (messageIndex + 1) % errorMessages.length;

    // Limpa o campo
    document.getElementById("password").value = "";
    document.getElementById("password").focus();
  }
}