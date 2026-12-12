// Bonus 1 · L'ascensore con while
// La consegna è nel README, alla voce "Bonus 1 · L'ascensore con while".

/*
  STEPS
  1 - Rispetto all'esercizio n. 2 ho dichiarato la variabile numberFloors fuori del ciclo, inizializzandola con 0;
  2 - Ho sostituito il for con un while come chiede l'esercitazione bonus: ho lasciato l'unica condizione che deve restare vera ad ogni ciclo (numberFloors <= floor);
  3 - L'incrementatore numberFloors++ l'ho spostato alla fine come ultima istruzione da ripetere ad ogni ciclo: in questo modo anche se il piano inserito dall'utente ha valore 0 restituirà comunque subito dopo in alert che è arrivato al piano desiderato.
*/

// # Fase di preparazione
let numberFloors = 0;
// # Fase di raccolta dati
const floor = parseInt(prompt(`A quale piano desidera andare?`));
// # Fase di elaborazione
if (isNaN(floor) || floor < 0) {
  // # Fase di output
  alert(`Piano non valido.`);
}
else {
  // # Fase di elaborazione
  while (numberFloors <= floor) {
    // # Fase di output  
    console.log(`Piano ${numberFloors}`);
    // # Fase di elaborazione
    if (numberFloors === floor) {
      // # Fase di output
      alert(`Sei arrivato al piano ${numberFloors}!`);
    }
    numberFloors++;
  }
}