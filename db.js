const mysql = require('mysql2/promise');

async function creaConnessione(){
const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'user', //placeholder for the real values
        password: 'pass',
        database: 'dbname'
    });
    return connection;
}
async function getImmagini() { //get da DB
    const conn=await creaConnessione();

    try {
        const [results, fields] = await conn.query("SELECT * FROM images"); 
        return results;
    } catch (err) {
        console.error(err);
        return [];
    }finally{
          conn.close();
    }
}


async function salvaImmagine(img) { //post su DB
    const conn = await creaConnessione();

    try {
        // La query con segnaposti nominati
         const [results, fields] = await conn.query(
            "INSERT INTO images (image_url,description,rating) VALUES (?, ?, ?)", 
            [img.image_url,img.description,img.rating]
        );
        console.log("Inserimento riuscito nel db!");
    } catch (err) {
        console.error("Errore nell'inserimento dell'immagine:", err);
    }finally{
          conn.close();
    }
}

async function trovaImmagine(id) { //FIND IMG
     const conn = await creaConnessione();

    try {
        // La query con segnaposti nominati
         const [results, fields] = await conn.query(
            "SELECT * FROM images WHERE id=?", 
            [id]
        );
        console.log("Trovata l' immagine!");
        return results[0];
        
     
    } catch (err) {
        console.error("Errore , immagine non trovata: ", err);
    }finally{
          conn.close();
    }
}


async function modificaImmagine(id, immagine) { //PUT
    const conn=await creaConnessione();
    try{
         await conn.query(
            "UPDATE images SET image_url=?,description=?,rating=? WHERE id=?;",
            [immagine.image_url,immagine.description,immagine.rating,id]
        );
        return true;
    }catch(err){
        console.error("Errore , immagine non trovata: ", err);
        return false;
    }finally{
        conn.close();
    }
}

async function eliminaImmagine(id) { //DELETE
    const conn=await creaConnessione();
    try{
        const[result]= await conn.execute(
            "DELETE FROM images WHERE id=?;",
            [id]
        );
        return true;
    }catch(err){
        console.error("Errore , immagine non trovata: ", err);
        return false;
    }finally{
        conn.close();
    }

}

function inizializza(callback){
   callback();
}

module.exports = {
    trovaImmagine,
    getImmagini,
    salvaImmagine,
    modificaImmagine,
    eliminaImmagine,
    inizializza
}