// Non modificare: crea un riquadro per ogni modulo.
function aggiungi(titolo, funzione) {
  const riquadro = document.createElement("section");
  const h = document.createElement("h2");
  const campo = document.createElement("input");
  const bottone = document.createElement("button");
  const risultato = document.createElement("p");
  h.textContent = titolo;
  bottone.textContent = "Prova";
  bottone.onclick = () => { risultato.textContent = funzione(campo.value); };
  riquadro.append(h, campo, " ", bottone, risultato);
  document.getElementById("giochi").append(riquadro);
}
