// Traccia 05 · La media dei voti
// La consegna è nel README, alla voce "05 · La media dei voti".

/*
  STEPS
  1 - Ho creato la variabile somVotes inizializzata a zero per calcolare poi la media dei voti (la somma / il numero dei voti);
  2 - Raccolgo dall'utente il numero dei voti accettando i numeri interi (così se premo il pulsante annulla non viene convertito in 0);
  3 - If: se il numero di voti non è un numero o è un numero inferiore a 1, allora restituisci in alert che non vi è nessun voto da calcolare;
  4 - Else: all'interno dell'else inserisco il for con un incrementatore di 1 dell'indice indexVotes finchè non è uguale al numero dei voti scelto dall'utente, all'interno del for raccolgo ad ogni ciclo qual è il voto;
  5 - Restituisco in console il valore dell'indice ad ogni cliclo col numero dei voti (per rendere visibile a quale voto ci si riferisce) e il valore di ogni voto;
  6 - Come ultima istruzione del for sommo i voti e li inserisco nella "scatola" somVotes (la somma dei voti);
  7 - Fuori dal ciclo creo la variabile averageVotes (media dei voti) e la inizializzo così = somVotes / numberVotes (somma dei voti / numero dei voti);
  8 - Per finire, restituisco sia in console che in alert la media dei voti citando la variabile averageVotes.
*/

// # Fase di preparazione
let somVotes = 0;

// # Fase di raccolta dati
const numberVotes = parseInt(prompt(`Quanti voti vuoi conoscere?`));

// # Fase di elaborazione
if (isNaN(numberVotes) || numberVotes < 1) {
  alert(`Nessun voto da calcolare.`);
}
else {
  for (let indexVotes = 1; indexVotes <= numberVotes; indexVotes++) {
    let Votes = parseInt(prompt(`Dammi il voto n. ${indexVotes} di ${numberVotes}:`));
    console.log(`Voto n. ${indexVotes} di ${numberVotes}: ${Votes};`);
    somVotes += Votes;
  }
  // # Fase di output
  let averageVotes = somVotes / numberVotes;
  console.log(`Media dei voti = ${averageVotes.toFixed(1)}.`);
  alert(`La media dei tuoi voti è: ${averageVotes.toFixed(1)}!`);
}