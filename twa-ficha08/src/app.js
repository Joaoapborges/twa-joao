import express from 'express'
import itemsRouter from './items/router.js'

const app = express()

// Logger
app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})

// Interpretar corpos JSON
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
    res.json({ ok: true, time: new Date() })
})

// Router dos itens
app.use('/api/items', itemsRouter)

// Rotas inexistentes
app.use((req, res) => {
    res.status(404).json({ error: 'not found' })
})

// Iniciar servidor
app.listen(3000, () => console.log('http://localhost:3000'))