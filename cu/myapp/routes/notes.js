var express = require('express');
var router = express.Router();

const { MongoClient } = require("mongodb");
const url = "mongodb+srv://wakacoron1231_db_user:wakacoron1231_db_user@ib.hnu3yfd.mongodb.net/"
const client = new MongoClient(url);

router.get('/',async (req,res) => {
    const database = client.db('notes');
    const notes = database.collection('notes');
    
    const query = {id:2};
    const note = await notes.findOne(query);
    
    res.json(note);
})

module.exports = router;