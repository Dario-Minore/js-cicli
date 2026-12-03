// Traccia 03 · Il listino dei biglietti
// La consegna è nel README, alla voce "03 · Il listino dei biglietti".

/*
  STEPS
  1 - Raccolgo il prezzo unitario dei biglietti dall'input dell'utente con const ticketPrice;
  2 - For: inizializzo il contatore dichiarando la variabile tickets = 1 (rappresenta il numero dei biglietti da 1 a 10), finche tickets <= 0 incrementa di 1 con tickets++; 
  3 - Ad ogni ciclo del for stampa in console il numero dei biglietti, partendo da un biglietto, fino a 10 biglietti al massimo e moltiplicando ogni volta il numero dei biglietti per il prezzo unitario (* ticketPrice).
*/

// # Fase di preparazione


// # Fase di raccolta dati
const ticketPrice = parseInt(prompt(`Quanto costa un biglietto?`, `€`));

// # Fase di elaborazione
  for(let tickets = 1; tickets <= 10; tickets++)
  {
// # Fase di output
    console.log(`Biglietti: ${tickets}, costo: ${tickets * ticketPrice}€`);
  }

