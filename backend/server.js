// const os = require('os');
// const add = require('./local-module.js');
// const chalk = require('chalk');

// console.log('Operating System Info:', os.platform());
// console.log('free memory', os.freemem());
// console.log('total-value', add(10, 20));
// console.log('external model chalk', chalk.blue('Hello world!'));
// console.log('os type', os.type());
// console.log('os platform',os.platform());
// console.log('os arch', os.arch());
// console.log('os hostnam', os.hostname());
// console.log('os.release', os.release());
// console.log('os uptime', os.uptime());
// console.log('os userinfo', os.userInfo());
// console.log('os.total memory', os.totalmem());
// console.log('os cpus', os.cpus().length);

import express from 'express'
import cors from 'cors'

const app = express();

app.use(cors());
app.use(express.json());

let items = [
    {id: 1, name:"Arpit"},
    {id: 2, name:"Anu"}
]

app.get('/api/items', (req, res)=>{
    res.json(items);
})

app.post('/api/items', (req, res)=> {
    const newItem = {
        id: Date.now(),
        name: req.body.name
    };
    items.push(newItem);
    res.status(201).json(newItem);
})

app.put('/api/items/:id',(req, res)=>{
    const selectedId = Number(req.params.id)
    const item = items.find(data => data.id === selectedId) 
    if(!item) return res.status(404).json({message: 'data not found'})
    item.name=req.body.name
    res.json(item)
})

app.delete('/api/items/:id',(req, res)=>{
    const selectedId = Number(req.params.id)
    items = items.filter(data => data.id !== selectedId) 
    res.status(204).send();
})

app.listen(5000, ()=>console.log('server is running in port 5000'))


