import express from 'express';
import 'dotenv/config'

const app = express(); //create an express application
const PORT = process.env.PORT|| 3000;  

app.use(express.json()); //accept any data come in json format

let teaData = []
let nextId = 1

//add new tea
app.post("/tea", (req, res)=>{
    const {name, price} = req.body

    const newTea = {
    id: nextId++, 
    name,
    price
    }

    teaData.push(newTea)
    res.status(201).send(newTea)

})

//get all tea
app.get('/tea', (req, res) => {
    res.status(201).send(teaData)
})

//get tea by id
app.get('/tea/:id', (req, res) => {
    const tea =  teaData.find(tea => tea.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send("tea not found")
    }

    res.status(201).send(tea)
})

//update tea

app.put('/tea/:id', (req, res) => {
    const tea = teaData.find(tea => tea.id === parseInt(req.params.id))
    if(!tea){
        res.status(404).send('tea not found')
    }
    tea.name = req.body.name
    tea.price = req.body.price
    res.status(201).send(tea)

})

app.delete('/tea/:id', (req, res) => {
    const index = teaData.findIndex(tea => tea.id === parseInt(req.params.id))
    if(index === -1){
        return res.status(404).send('tea not found')
    }
    

    teaData.splice(index, 1)
    res.status(201).send('deleted')
    
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
})