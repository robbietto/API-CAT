const http = require('http');
const db = require('./db.js');
const PORT = 1337;


const getBody = (req, callback) => {
    let chunks = [];
    req.on("data", chunk => chunks.push(chunk));
    req.on("end", () => {
        let body = chunks.join();
        callback(body);
    });
}

const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const urlSplit = req.url.split("/");
    urlSplit.shift();


    if (urlSplit[0] === "immagini") {
        const id = parseInt(urlSplit[1]);
        if (req.method === 'GET' && !id) {
            res.end(JSON.stringify(await db.getImmagini()));
        } else if (req.method === 'GET' && id) {
            const trovata = await db.trovaImmagine(id);
            if (trovata) {
                res.end(JSON.stringify(trovata));
            } else {
                res.statusCode = 404;
                res.end();
            }
        } else if (req.method === 'POST' && !id) {
            getBody(req,async body => {
                let image = JSON.parse(body);
                await db.salvaImmagine(image);
                res.statusCode = 201;
                res.end();
            });
        } else if (req.method === 'PUT' && id) {
            getBody(req, async body => {
                let immagine = JSON.parse(body);
                let ok = await db.modificaImmagine(id, immagine);
                if (!ok) {
                    res.statusCode = 404;
                }
                res.end();
            });
        } else if (req.method === 'DELETE' && id) {
            let ok = await db.eliminaImmagine(id);
            if (!ok) {
                res.statusCode = 404;
            }
            res.end();
        } else {
            res.statusCode = 404;
            res.end();
        }

    } else {
        res.statusCode = 404;
        res.end();
    }
});

db.inizializza(()=>{
    server.listen(PORT, () => {
    console.log('Server in ascolto su http://localhost:' + PORT);
    });
});