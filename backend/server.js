var express = require('express')
var mongoose = require('mongoose')
var cors = require('cors')
require('dotenv').config()

var app = express()
app.use(cors())
  app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(function() { console.log('db connected') })
.catch(function(e) { console.log(e) })

var aptSch = new mongoose.Schema({
  cName: { type: String, required: true },
    dt: { type: String, required: true },
  tm: { type: String, required: true },
    srv: { type: String, required: true }
})

var Apt = mongoose.model('Apt', aptSch)

app.post('/api/appointments', async function(req, res) {
  try {
      var d = req.body;
    var a = new Apt({ cName: d.cName, dt: d.dt, tm: d.tm, srv: d.srv })
      await a.save()
    res.status(201).json(a)
  } catch (err) {
      res.status(400).json({ error: 'err' })
  }
})

app.get('/api/appointments', async function(req, res) {
  try {
      var data = await Apt.find().sort({ dt: 1, tm: 1 })
    res.json(data)
  } catch (err) {
      res.status(500).json({ error: 'err' })
  }
})

var p = process.env.PORT || 5000
app.listen(p, function() {
  console.log('server running')
})