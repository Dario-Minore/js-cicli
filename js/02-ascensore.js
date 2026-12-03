// Traccia 02 · L'ascensore
// La consegna è nel README, alla voce "02 · L'ascensore".

/*
  STEPS
  1 - Dichiaro e inizializzo la costante floor con l'input dell'utente tramite la proprietà parseInt() che legge le cifre fino alla prima virgola o primo carattere (non traducendo null in 0 come fa la proprietà Number() che traduce l'input in numeri!);
  2 - If: se floor non è un carattere oppure è < 0 allora restituisce in alert che il piano inserito non è valido;
  3 - Else: in tutti gli altri casi con for creo il ciclo dichiarando la nuova variabile numberFloors inizializzandola a 0 e inizia l'incremento di 1 fintanto che numberFloors è <= a floor;
  4 - Il for stamperà a che piano si troverà l'ascensore per ogni piano raggiunto fino al piano desiderato;
  5 - If all'interno del ciclo for: ad ogni ciclo controllerà se floor e numberFloors avranno pari valore, quando tale condizione si verificherà avvertirà l'utente dell'ascensore in alert che ha raggiunto il piano desiderato!
*/

// # Fase di preparazione


// # Fase di raccolta dati
const floor = parseInt(prompt(`A quale piano desidera andare?`));

// # Fase di elaborazione
if(isNaN(floor) || floor < 0)
{
// # Fase di output
  alert(`Piano non valido.`);
}
else
{
// # Fase di elaborazione
for(let numberFloors = 0; numberFloors <= floor; numberFloors++)
{
// # Fase di output  
  console.log(`Piano ${numberFloors}`);
// # Fase di elaborazione
  if(numberFloors === floor)
  {
// # Fase di output
    alert(`Sei arrivato al piano ${numberFloors}!`);
  }
}
}

