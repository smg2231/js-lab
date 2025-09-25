const express = require('express')
const app = express()
const port = 3000
//json body middleware
app.use(express.json())
let animals = []
animals.push({
    "name": "tina",
    "type": "schnauser",
    "age": "5"
})
animals.push({
    "name": "indie",
    "type": "malamute",
    "age": "14"
})
animals.push({
    "name": "boone",
    "type": "retriever",
    "age": "4"
})
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/cats', (req, res) => {
  res.send('meow')
})
app.get('/dogs', (req, res) => {
    const payload = {
      message: "grrrrr ruff ruff"
    }
  res.send(payload)
})
app.get('/animals', (req, res) => {
  res.send(animals)
})
app.post('/dogs', (req, res) => {
  console.log(req.body)
  res.send('you gave me a dog')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
