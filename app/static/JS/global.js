
// barra lateral (menu)

const button = document.querySelector('.bar');

button.addEventListener('click', () => {
  button.classList.toggle('active');
});

const buttonInfo = document.getElementById("informaçoes");
const side = document.getElementById("side-bar");

buttonInfo.addEventListener("click", function() {
  side.classList.toggle("ativo");
});