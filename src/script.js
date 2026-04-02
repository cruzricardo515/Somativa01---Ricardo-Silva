const container = document.querySelector("#container");
const btnZerar = document.querySelector("#btn-zerar");
const text = document.querySelector("#btn-registrar");

container.addEventListener("mouseenter", () => {
  container.style.backgroundColor = "#994949";

container.addEventListener("mouseleave", () => {
  container.style.backgroundColor = "  #c9c9c9"; 
});
})

document.addEventListener("keydown", (event) => {
  if (event.key === "r") {
    contador = 0;
    contadorEl.textContent = contador;
  }
});


  text.addEventListener("input", () => {
    previewTexto.textContent = "Digitando: " + text.value;
  });


