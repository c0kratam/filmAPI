import express from "express";
const PORT = 3000;
const app = express();
app.use(express.json());
app.listen(PORT, ()=>{
    console.log("Server runs")
})
const films = [
    {id:1, title: "Titanic", year:1997},
    {id:2, title: "Harry Potter", year:2001},
    {id:3, title: "Godfather", year:1970},
    {id:4, title: "Rocky", year:1976},
]
app.get("/films", (req,res)=>{
    res.status(200).json(films);
});
app.get("/films/:id", (req,res)=>{
    const filmId = +req.params.id;
    const film = films.find(film => film.id === filmId);
    if(!film){
        return res.status(404).json({message: "Film not found"});
    }
    res.status(200).json(film)
})
app.post("/films", (req,res) =>{
    const {title,year} = req.body;
    if(!title || !year){
        return res.status(400).json({message: "Invalid credentials"})
    }
    const id = films[films.length -1]?.id +1
    const film = {id,title, year};
    films.push(film)
    res.status(201).json(film)
})
app.put("/films/:id", (req,res)=>{
    const filmId = Number(req.params.id);
    const film = films.find(film => film.id === filmId);
    if(!film){
        return res.status(400).json({message: "Invalid credentials"})
    }
    const index = films.indexOf(film)
    const {title,year} = req.body;
    if(!title || !year){
        return res.status(400).json({message: "Invalid credentials"})
    }
    films[index] ={
        id: film.id,
        title: title,
        year: year
    }
    res.status(200).json(films[index]);
});
app.delete("/films/:id", (req,res)=>{
    const filmId = +req.params.id;
    const film = films.find(film => film.id === filmId);
    if(!film){
        return res.status(404).json({message: "Film not found"});
    }
    const index = films.indexOf(film);
    films.splice(index,1);
    res.status(400).json({message:"Deleted successfully"});
});
// app.patch("/films/:id", (req,res)=>{
//     const filmid = +req.params.id;
//     const film = films.find(film => isSecureContext.id === filmId);
//     if(!film){
//         return res.status(404).json({message: "Film not found"});
//     }
//     const {title,year} = req.body;
//     const index = films.indexOf(film);
//     films[index] = {
//         id:film.id,
//         title: title || films.title,
//         year: year || films.year,
//     };
//     res.status(200).json(films[index]);
//     res.status(200).json(film)
// })
