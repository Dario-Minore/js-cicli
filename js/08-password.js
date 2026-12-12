// Traccia 08 · La password in 3 tentativi
// La consegna è nel README, alla voce "08 · La password in 3 tentativi".

/*
  STEPS
  1 - Dichiaro le variabili con scope globale al di fuori del ciclo e delle condizioni (passWord e attempts inizializzata a 3 e pronta per il decremento di 1 per ogni ciclo);
  2 - Raccolgo con prompt la password all'interno del do, e per ogni ciclo decremento di 1 la variabile attempts ("tentativi");
  3 - If all'interno del do: faccio controllare se la password è corretta (il cui valore è equivalente a `segreta26`), e se sì restituirà in alert `Benvenuto!`;
  4 - Else: altrimenti restituirà in console che la password è sbagliata e il numero di tentativi rimasti;
  5 - Con il secondo if controllo anche se i tentativi si sono azzerati e la password è ancora diversa da quella corretta: in questo caso restituisco in alert il messaggio `Bloccato.`;
  6 - While: tutte le istruzioni e i controlli all'interno del do dovranno essere eseguiti fintantochè la password è diversa da quella corretta e il valore della variabile attempts (il numero di tentativi) si trova nel range tra 3 e 1.
*/

// # Fase di preparazione
let passWord = ``;
let attempts = 3;

do {
  // # Fase di raccolta dati
  passWord = prompt(`Inserisci la password qui:`);
  // # Fase di elaborazione
  attempts--;
  if (passWord === `segreta26`) {
    // # Fase di output
    alert(`Benvenuto!`);
  }
  else {
    console.log(`Password sbagliata. Tentativi rimasti: ${attempts}.`);
  }
  if (attempts === 0 && passWord != `segreta26`) {
    alert(`Bloccato.`);
  }
}
while (passWord != `segreta26` && attempts <= 3 && attempts >= 1)


