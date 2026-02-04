let numgattiTot = 44;
let numgattiInFila = 6;

let numFile = Math.floor(numgattiTot / numgattiInFila);

console.log("Numero di file di gatti: " + numFile);

let numgattiRimanenti = numgattiTot % numgattiInFila;

console.log("Numero di gatti rimanenti: " + numgattiRimanenti);

let numgattiMancanti = numgattiInFila - numgattiRimanenti;

console.log("Numero di gatti mancanti per completare l'ultima fila: " + numgattiMancanti);

console.log(`ci sono ${numFile} file di gatti e ne mancano ${numgattiMancanti} per completare l'ultima fila con un avanzo di ${numgattiRimanenti} gatti `);


