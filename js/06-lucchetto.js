// Traccia 06 · Il lucchetto
// La consegna è nel README, alla voce "06 · Il lucchetto".

/*
  STEPS
  1 - Dichiaro e inizializzo la variabile combinationCode;
  2 - Do: ad ogni ciclo prima esegue le istruzioni il prompt e l'alert e poi verifica la condizione (il ciclo riparte fintanto la variabile è diversa dalla combinazione giusta); 
  3 - All'interno del ciclo fa un controllo con l'if che verifica se la combinazione è giusta dà in alert che il lucchetto è stato sbloccato, altrimenti restituisce in alert che è sbagliata ed il ciclo ricominica e finisce quando la combinazione è esatta;
*/

// # Fase di preparazione
let combinationCode = '';


// # Fase di elaborazione
do {
  // # Fase di raccolta dati
  combinationCode = prompt(`Inserisci la combinazione:`);
  if (combinationCode === '482') {
    // # Fase di output
    alert(`Lucchetto aperto!`);
  }
  else {
    console.log(`Combinazione sbagliata, riprova.`);
  }
}
while (combinationCode != '482');


