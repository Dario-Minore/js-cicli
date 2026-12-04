// Traccia 04 · Il coro dello stadio
// La consegna è nel README, alla voce "04 · Il coro dello stadio".

/*
  STEPS
  1 - Raccolgo i dati word e repeat (rispettivamente: la parola da ripetere e le volte in cui deve essere ripetuta), e poi dichiaro e inizializzo totWord (la nuova variabile che conterrà il totale delle parole ripetute);
  2 - For: faccio partire l'indice a 1, incrementandolo ad ogni ciclo di 1, finchè non avrà raggiunto lo stesso valore di repeat;
  3 - Ad ogni ciclo stampa in console il valore dell'indice e la parola scelta dall'utente separati da quel punto mediano;
  4 - Dopo la stampa eseguo un accumulo all'interno della variabile totWord: ad ogni ciclo verrà aggiunta la stessa parola, insieme ad uno spazio vuoto, per quante volte risulterà il valore di repeat;
  5 - Fuori il ciclo for in output restituisco con un alert il valore di totWord.
*/




// # Fase di raccolta dati
const word = prompt(`Scrivimi una parola e creerò un coro per te:`);
const repeat = parseInt(prompt(`Quante volte devo ripeterla?`, `scrivi un numero`));
// # Fase di preparazione
let totWord = "";
// # Fase di elaborazione
for(let i = 1; i <= repeat; i++)
{
// # Fase di output
console.log(`${i} · ${word}`);
// # Fase di elaborazione
totWord += word + " ";
}
// # Fase di output
alert(`${totWord}`);