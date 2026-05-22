const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const Note = require('../../models/Note');

// In-memory store
const notes = [];
let nextId = 1;

// @route    POST api/notes
// @desc     Create a note
// @access   Public
router.post('/',
    check('title', 'Title is required').notEmpty(),
    check('body', 'Body is required').notEmpty(),
    (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { title, body } = req.body;

    const note = new Note(title, body);
    note.id = nextId++;
    notes.push(note);

    res.status(201).json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route    GET api/notes
// @desc     Get all notes
// @access   Public
router.get('/', (req, res) => {
  try {
    res.json(notes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route    GET api/notes/:id
// @desc     Get note by ID
// @access   Public
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const note = notes.find((n) => n.id === id);

    if (!note) {
      return res.status(404).json({ msg: 'Note not found' });
    }

    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route    PUT api/notes/:id
// @desc     Update a note
// @access   Public
router.put('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const note = notes.find((n) => n.id === id);

    if (!note) {
      return res.status(404).json({ msg: 'Note not found' });
    }

    const { title, body } = req.body;

    if (title) note.title = title;
    if (body) note.body = body;
    note.updatedAt = new Date();

    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route    DELETE api/notes/:id
// @desc     Delete a note
// @access   Public
router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) {
      return res.status(404).json({ msg: 'Note not found' });
    }

    notes.splice(index, 1);

    res.json({ msg: 'Note removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;