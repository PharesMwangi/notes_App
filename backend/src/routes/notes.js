const express = require('express');
const Note = require('../models/Notes');
const router = express.Router();

//get operations /api/notes?userId
router.get('/', async (req, res) => {
    try {
        const { userId } = req.query;
        const filter = userId ? { userId } : {};
        const notes = await Note.find(filter).sort({ createdAt: -1 });
        res.json(notes);
    } catch (error) {
        console.error('GET /api/notes error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

//post /api/notes
router.post('/', async (req, res) =>{
    const { userId, title, content } = req.body;

    if(!title ) return res.status(400).json({ message: 'Give is the title my G..!!'});

    const note = await Note.create({title, content, userId});
    res.status(201).json(note);
});

//update  /api/notes/:id
router.put('/:id', async (req, res) =>{
    const {id} = req.params;
    const { title, content } = req.body;

    const updated = await Note.findByIdAndUpdate(
        id, 
        { $set: {title, content}},
        { new: true }
    );
    if(!updated)return res.status(404).json({message: 'There was nothing'});
    res.json(updated);
});

//delete
router.delete('/:id', async (req, res) =>{
    const {id} = req.params;

    const result = await Note.deleteOne({_id: id});
    if(result.deleteOne == 0) return res.status(404).json({message: 'Nothing for you to delete'});
    res.status({ ok : true});
})

module.exports = router;