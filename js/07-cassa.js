// Traccia 07 · La cassa del supermercato
// La consegna è nel README, alla voce "07 · La cassa del supermercato".

/*
  STEPS
  1 - Dichiaro e inizializzo le tre variabili che servono per il prezzo unitario, la somma dei prezzi e l'indice per il numero di prodotti;
  2 - Do: raccolgo i prezzi unitari con prompt archiviando numeri interi con parseInt;
  3 - All'interno del do faccio un controllo con if: se il prezzo unitario non è un numero oppure è < 0 restituisco in console che il prezzo non è valido;
  4 - Else: altrimenti somma tutti i prezzi unitari all'interno della variabile sumPrices (in questo modo non verranno sommati i prezzi il cui valore non è un numero intero oppure i prezzi con un valore negativo inferiore cioè a 0);
  5 - Un if all'interno di questo else: se il prezzo unitario è > 0 incrementa di 1 l'indice i (in questo modo l'indice conteggerà soltanto i prezzi maggiori di zero per evitare che conteggi anche lo 0);
  6 - While del ciclo do: eseguirà il ciclo fintanto chè il prezzo unitario sarà diverso da 0, infatti la traccia dice che quando il prezzo avrà valore 0 dovrà fermarsi il ciclo;
  7 - Quando il prezzo sarà allora uguale a 0 il ciclo si interrompe e restituisco in alert fuori dal ciclo il numero dei prodotti il cui prezzo è stato sommato e aggiunto nella variabile sumPrice tramite il valore dell'indice i, e il valore della variabile sumPrices che conterrà la somma dei prezzi unitari.
*/

// # Fase di preparazione
let unitPrice = 0;
let sumPrices = 0;
let i = 0;
// # Fase di raccolta dati
do {
  unitPrice = parseInt(prompt(`Prezzo prodotto:`, `€`));
  // # Fase di elaborazione
  if (isNaN(unitPrice) || unitPrice < 0) {
    console.log(`Prezzo non valido!`);
  }
  else {
    sumPrices += unitPrice;
    if (unitPrice > 0) {
      i++;
    }
  }
}
while (unitPrice != 0)
// # Fase di output
alert(`Totale di ${i} prodotto/i: ${sumPrices}€`);

