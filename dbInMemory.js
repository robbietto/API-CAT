let immagini = [];
const dbFilePath = './db.json';
let dbChanged = false;
const fs = require("node:fs");
function getImmagini() {
    return immagini;
}


function salvaImmagine(img) {
    immagini.push(img);
}

function trovaImmagine(id) {
    let trovata;
    immagini.forEach(element => {
        if (element.id === id) {
            trovata = element;
        }
    });
    return trovata;
}

function trovaIndiceImmagine(id) {
    let indice = null;
    immagini.forEach((img, i) => {
        if (img.id === id) {
            indice = i;
        }
    });
    return indice;
}

function modificaImmagine(id, immagine) {
    let indice = trovaIndiceImmagine(id);
    if (indice) {
        immagini[indice] = immagine;
        return true;
    } else {
        return false;
    }
}

function eliminaImmagine(id) {
    const indice = trovaIndiceImmagine(id);
    if (indice) {
        immagini.splice(indice, 1);
        return true;
    } else {
        return false;
    }
}

function inizializza(callback){
    fs.readFile(dbFilePath, (err, content) => {
        if(!err){
            console.log('caricamento db riuscito');
            immagini=JSON.parse(content);
        } else {
            console.log('caricamento db non riuscito');
        }

        setInterval(() => { //ogni secondo
        const dbContent = JSON.stringify(getImmagini());
        fs.writeFile(dbFilePath, dbContent, err => {
            if (!err) {
                console.log("il db e' stato salvato");
            } else {
                console.log("Non sono stato in grado di salavre il db");
            }
        })
    }, 1000);

    callback();
    });
}

module.exports = {
    trovaImmagine,
    getImmagini,
    salvaImmagine,
    modificaImmagine,
    eliminaImmagine,
    inizializza
}