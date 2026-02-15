$(document).ready(function () {
  console.log(document.querySelector("header button"));
  console.log($("#botao-cancelar"));

  // document
  //   .querySelector("header button")
  //   .addEventListener("click", function () {
  //     alert("clicou");
  //   });

  $("header button").click(function () {
    $("form").slideDown();
  });
  $("#botao-cancelar").click(function () {
    $("form").slideUp();
  });

  $("form").on("submit", function (e) {
    e.preventDefault();
    const enderecoDaNovaImagem = $("#endereco-image-new").val();
    const novoItem = $("<li style='display:none'></listyle=>");

    $(`<img src='${enderecoDaNovaImagem}'/>`).appendTo(novoItem);
    $(`<div class='overlay-image-link'>
        <a href='${enderecoDaNovaImagem}' target ='_blank' tittle='Ver imagem em tamanho real'>
        Ver imagem em tamanho real
        </div>
        `).appendTo(novoItem);
    $(novoItem).appendTo("ul");
    $(novoItem).fadeIn(1000);
    $("#endereco-image-new").val("");
  });
});
