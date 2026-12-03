const express = require("express");
const cookieParser = require('cookie-parser');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 3000;


app.use(express.static(__dirname));
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.get('/szukaj/{:optionalArgument}', (req, res) => {    
    res.send(`<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja strona</title>
    <style>
        *{
            padding: 0;
            margin: 0;
        }
        body{
            background-color: #191b1b;
        }
        p{
            font-size: 20px;
            color: #99e1d9;
        }
        p:nth-of-type(1){
            font-size: 30px;
            margin-bottom: 15px;
        }
        a{
            text-decoration: none;
            font-size: 18px;
            color: #679ea1;
        }
        a:hover{
            color: #f0f7f4;
        }
    </style>
</head>
<body>       
    <p>Przykład zastosowania \'encodeUri\':</p>
    <p>${req.params.optionalArgument}<p>
    <a href="/">Powrót</a>
</body>
</html>`);
});

app.get('/szukaj', (req, res)=>{
    const thisPath = req.query.input;
    if(thisPath != null && thisPath != ""){
        const parametrs = new URLSearchParams({
            userInput: req.query.input,
            myOwnArgument: Math.floor(Math.random()*100+1) + "abcdefghij"[Math.floor(Math.random()*10)],
        });
        const newPath = `/szukaj/${encodeURI(parametrs.toString())}`;
        switch(thisPath){
            case "starcraft2":
            case "StarCraft2":
            case "Starcraft2":
            case "StarCraft 2":                
                res.redirect('/informacje/10');
                break;
            case "WarcraftIII":
            case "warcraftIII":
            case "Warcraft3":
            case "warcraft3":
                res.redirect('informacje/11');
                break;
            case "Command&Conquers":
            case "Command&conquers":
            case "command&conquers":
                res.redirect('/informacje/95');
                break;
            default:
                res.redirect(newPath);
                break;
        }
    }
    else{
        res.sendFile(path.join(__dirname, "search.html"));    
    }
})


app.get('/informacje/:id', (req, res)=>{
    const id = req.params.id;
    switch(id){
        case "10":
            res.sendFile(path.join(__dirname, "starcraft2.html"));
            break;
        case "11":
            res.sendFile(path.join(__dirname, "warcraft3.html"));
            break;
        case "95":
            res.sendFile(path.join(__dirname, "command.html"));
            break;
        default:
            res.send("Nie znaleziono informacji :( <br><a href='/'>Return</a>")
            break;
    }
});


app.get('/kontakt', (req, res)=>{
    res.sendFile(path.join(__dirname, "kontakt.html"));
});

app.post('/sprawdzaniePol', (req, res)=>{
    const name = req.body.name;
    const message = req.body.message;
    if(name != "" && message != ""){
        fs.writeFile('error.txt', "", err=>{if(err) throw err;});
        res.redirect('/potwierdzenie');
    }
    else{
        fs.writeFile('error.txt', "Musisz uzupełnić pola!", err=>{if(err) throw err;});
        res.redirect('/kontakt');
    }
});


//temporary, secondary path to throw an error and write it on kontakt page.... with fetch :)
app.get('/error', (req, res)=>{
    fs.readFile("error.txt", 'utf8', (e, data)=>{
        if(e){throw e;}
        res.send(data);
    })
});

 
app.get('/potwierdzenie', (req, res) =>{
    fs.writeFile('error.txt', "", err=>{if(err) throw err;});
    res.send(`<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja strona</title>
    <style>
        *{
            padding: 0;
            margin: 0;
        }
        body{
            background-color: #191b1b;
        }
        p{
            font-size: 30px;
            color: #99e1d9;
        }
        a{
            text-decoration: none;
            font-size: 18px;
            color: #679ea1;
        }
        a:hover{
            color: #f0f7f4;
        }
    </style>
</head>
<body>       
    <p>Wiadomość została przesłana!</p>
    <a href="/">Powrót</a>
</body>
</html>`);
});


// main path and main page...
app.get('/', (req, res) => {
    fs.writeFile('error.txt', "", err=>{if(err) throw err;});
    res.sendFile(path.join(__dirname, "mainPage.html"));
});

app.get('/usunCiasteczka', (req, res) =>{
    res
    .clearCookie('kategoria')
    .clearCookie('cookie1')
    .redirect("/preferencje");
});

app.post('/wynikPreferencji', (req, res) =>{
    res
    .cookie("kategoria", req.body.selector, {maxAge: 1000 * 3600 * 24 * 30})
    .cookie("cookie1", "Cookie - 🍪")
    .redirect('/ostatecznyWynikPreferecji');
});

app.get('/ostatecznyWynikPreferecji', (req, res)=>{
    res.send(`<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja strona</title>
    <style>
        *{
            padding: 0;
            margin: 0;
        }
        body{
            background-color: #191b1b;
        }
        p{
            font-size: 22px;
            color: #99e1d9;
        }
        p:nth-of-type(1){
            margin-bottom: 10px;
            font-size: 30px;
        }
        a{
            text-decoration: none;
            font-size: 18px;
            color: #679ea1;
        }
        button{
            margin: 10px auto 20px auto;
            background-color: transparent;
            border-radius: 3px;
            border: 1px solid #f0f7f4;
            color: #99e1d9;
            width: 140px;
            height: 35px;
            line-height: 35px;
            text-aling: center;
        }
        a:hover{
            color: #f0f7f4;
        }
    </style>
</head>
<body>       
    <p>Cookies:</p>
    <p>${req.cookies.kategoria}</p>
    <p>${req.cookies.cookie1}</p>
    <button><a href='/usunCiasteczka'>Usuń ciasteczka</a></button><br>
    <a href="/">Powrót</a>
</body>
</html>`);
});

app.get('/preferencje', (req, res) => {
    res.sendFile(path.join(__dirname, "preferencje.html"));
});


//Probably less useful paths in code...

//plik's path
app.get('/plik', (req, res) => {
    res.sendFile(path.join(__dirname, "informator.txt"))
});

// path to download something "really important"
app.get('/pobierz', (req, res) =>{
    res.download('informator.txt');
});

//danes path
app.all('/dane', (req, res)=>{
    res.send(`<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja strona</title>
    <style>
        *{
            padding: 0;
            margin: 0;
        }
        body{
            background-color: #191b1b;
        }
        p{
            font-size: 30px;
            color: #99e1d9;
        }
        a{
            text-decoration: none;
            font-size: 18px;
            color: #679ea1;
        }
        a:hover{
            color: #f0f7f4;
        }
    </style>
</head>
<body>       
    <p>Metoda żądania: ${req.method}</p><br>
    <p>Adres żądania: ${req.originalUrl}</p><br>
    <p>Ip klienta: ${req.ip}</p><br><br>
    <a href="/">Powrót</a>
</body>
</html>`);
});

//status's path
app.get('/status', (req, res)=>{
    res.set('X-Serwis', "MojaStrona").send(`
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja strona</title>
    <style>
        *{
            padding: 0;
            margin: 0;
        }
        body{
            background-color: #191b1b;
        }
        p{
            font-size: 30px;
            color: #99e1d9;
        }
        a{
            text-decoration: none;
            font-size: 18px;
            color: #679ea1;
        }
        a:hover{
            color: #f0f7f4;
        }
    </style>
</head>
<body>
    <p>Serwer działa poprawnie</p>
    <a href="/">Powrót</a>
</body>
</html>`);
});

//opis's path
app.get('/api', (req, res) =>{
    const array = [
        {"first posible option: " : "Starcraft Brood War"},
        {"second posible option: " : "Civilization V"},
        {"third posible option: " : "Command & Conquer: Red Alert 2"},
        {"fourth posible option: " : "Age of Empires II"},
        {"fifth posible option: " : "Company of Heroes"}
    ];
    res.json(array);
});

//Except this one...

app.use('/{:anything}', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja strona</title>
    <style>
        *{
            padding: 0;
            margin: 0;
        }
        body{
            background-color: #191b1b;
        }
        p{
            font-size: 30px;
            color: #99e1d9;
            font-style: bold;
        }
        a{
            text-decoration: none;
            font-size: 18px;
            color: #679ea1;
        }
        a:hover{
            color: #f0f7f4;
        }
    </style>
</head>
<body>
    <p>404 Not found!</p>
    <a href="/">Powrót</a>
</body>
</html>`);
});



app.listen(PORT, console.log(`Server is active! http://localhost:${PORT}`));
