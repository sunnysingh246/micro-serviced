const express = require('express')
const cluster = require('cluster')
const os = require('os')
const app = express()

const morgan = require('morgan')
app.use(morgan('dev'))

const port = process.env.PORT || 3002

app.get('/stress-test', (req, res) => {
    for (let i = 0; i < 10000000; i++) {

    }
    res.send('Hello world')
})

if (cluster.isPrimary) {
    const numWorkers = os.cpus().length
    console.log(`Stress master ${process.pid} is running with ${numWorkers} workers`)

    for (let i = 0; i < numWorkers; i++) {
        cluster.fork()
    }

    cluster.on('exit', (worker) => {
        console.log(`Worker ${worker.process.pid} died. Restarting...`)
        cluster.fork()
    })
} else {
    app.listen(port, () => {
        console.log(`Stress worker ${process.pid} is running on port http://localhost:${port}`)
    })
}