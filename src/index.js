const path = require('node:path')
const express = require('express')
const router = require('./routes')

const app = express()

// Confirguração do EJS
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// Confirguração de arquivos estático
app.use(express.static('public'))

//Configuração para ler dados da requisição
app.use(express.urlencoded({ extended: true }))

//Rotas da Aplicação
app.use(router)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log(`Aplicação Iniciada em http://localhost:3000`))