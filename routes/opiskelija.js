const express = require('express');
const router = express.Router();
const opiskelija = require('../models/opiskelija_model');

// Hae kaikki opiskelijat
router.get('/', function(req, res) {
    opiskelija.getAll(function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Hae yksittäinen opiskelija
router.get('/:id', function(req, res) {
    opiskelija.getOne(req.params.id, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Lisää opiskelija
router.post('/', function(req, res) {
    opiskelija.add(req.body, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.status(201).json(result);
        }
    });
});

// Muokkaa opiskelijaa
router.put('/:id', function(req, res) {
    opiskelija.update(req.params.id, req.body, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Poista opiskelija
router.delete('/:id', function(req, res) {
    opiskelija.delete(req.params.id, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

module.exports = router;