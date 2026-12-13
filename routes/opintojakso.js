const express = require('express');
const router = express.Router();
const opintojakso = require('../models/opintojakso_model');

// Hae kaikki opintojaksot
router.get('/', function(req, res) {
    opintojakso.getAll(function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Hae yksittäinen opintojakso
router.get('/:id', function(req, res) {
    opintojakso.getOne(req.params.id, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Lisää opintojakso
router.post('/', function(req, res) {
    opintojakso.add(req.body, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.status(201).json(result);
        }
    });
});

// Muokkaa opintojaksoa
router.put('/:id', function(req, res) {
    opintojakso.update(req.params.id, req.body, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Poista opintojakso
router.delete('/:id', function(req, res) {
    opintojakso.delete(req.params.id, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

module.exports = router;