const express = require('express')
const app = express()

const proxy = require('express-http-proxy')
app.use('/stress-test', proxy('http://localhost:3002'))

app.listen(3000, () => {
    console.log("Gateway service is running on port http://localhost:3000")
})


