const express = require('express')
const app = express()
const port = 3000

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

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
