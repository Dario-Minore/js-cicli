// Bonus 2 · Troppo alto, troppo basso
// La consegna è nel README, alla voce "Bonus 2 · Troppo alto, troppo basso".

/*
  STEPS
  1 - Per visualizzare i messaggi in console ho trascinato la pagina html connessa a questa in una scheda di Chrome con la console già aperta;
  2 - Ho dichiarato e inizializzato prima di tutto la costante numberGuess (il numero da indovinare) con Math.floor(Math.random() * 100) + 1 (restituirà un numero randomico intero da 1 a 100), e successivamente ho dichiarato e inizializzato la variabile attempts (i tentativi) e la variabile userNumber (il numero che scriverà l'utente);
  3 - Inizia il ciclo do: raccolgo il numero dall'utente con il prompt e poi inizio a fare una serie di controlli con if (se il valore non è un numero oppure l'utente preme annulla restituisco in console che bisogna inserire un numero da 1 a 100 e questo viene conteggiato come tentativo, se il numero è più grande di quello da indovinare restituisco in console che è troppo grande, se, invece, è inferiore restituisco in console che è troppo piccolo);
  4 - Incremento di uno la variabile attempts così conteggerà ad ogni ciclo il tentativo;
  5 - Gli ultimi due controlli: se il numero scelto dall'utente è uguale a quello da indovinare restituisco in alert che l'utente ha indovinato in n tentativi;
  6 - L'ultimo controllo: se l'utente non è riuscto a indovinare ancora il numero dopo il terzo tentativo restituisco in alert un consiglio :);
  7 - While: tutte le istruzioni sopra dovranno essere ripetute dalla prima all'ultima in quest'ordine finché il numero scelto dall'utente è diverso da quello da indovinare, ovviamente.
*/

// # Fase di preparazione
const numberGuess = Math.floor(Math.random() * 100) + 1;
// console.log(`Numero da indovinare: ${numberGuess}.`);
let attempts = 0;
let userNumber = ``;

do {
  // # Fase di raccolta dati
  userNumber = parseInt(prompt(`Indovina il numero che ho scelto da 1 a 100. Fai il tuo tentativo:`));
  // # Fase di elaborazione 
  // # Fase di output 
  if (isNaN(userNumber)) {
    console.log(`Scrivi un numero da 1 a 100.`);
  }
  if (userNumber > numberGuess) {
    console.log(`Numero troppo alto, riprova.`);
  }
  else if (userNumber < numberGuess) {
    console.log(`Numero troppo basso, riprova.`);
  }
  attempts++;
  if (numberGuess === userNumber) {
    alert(`Hai indovinato in ${attempts} tentativi/o!`);
  }
  else if (attempts === 3 && numberGuess != userNumber) {
    alert(`Non andare a tentoni, lo vuoi un consiglio? Scegli sempre il valore centrale dell'intervallo rimasto: sicuramente riuscirai a indovinare il numero che ho scelto in molti meno tentativi, prova! Inizia da 50 e regolati ogni volta: se poi è troppo alto prova con 25, se è troppo basso, invece, prova con 75.`);
  }
}
while (numberGuess != userNumber)

