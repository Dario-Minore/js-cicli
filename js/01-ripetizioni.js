// Traccia 01 · Le ripetizioni
// La consegna è nel README, alla voce "01 · Le ripetizioni".

/*
  STEPS
  1 - Dichiaro e inizializzo fuori dal ciclo for la costante set = 10; 
  2 - For: dichiaro e inizializzo la variabile rep = 1 , fintanto che sarà <= alla variabile set che ha valore 10 allora incrementa di 1 con rep++;
  3 - If annidato nel for: controlla ad ogni ciclo se il valore e il tipo delle variabili rep e set si equivalgono, quando la condizione risulta true stampa in console che la serie è finalmente finita!
*/

// # Fase di preparazione
const set = 10;

// # Fase di raccolta dati

// # Fase di elaborazione
for (let rep = 1; rep <= set; rep++) {
// # Fase di output
  console.log(`Ripetione ${rep}`);
// # Fase di elaborazione
  if (rep === set) {
// # Fase di output
    console.log(`Serie finita!`);
  }
}

