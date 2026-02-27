const express = require('express')

const app = express()

app.get('/', (req, res) => {
    res.send("<div>Colar</div>")
})

app.listen(3000, () => {
    console.log ("O servidor está rodando na porta 3000")
})