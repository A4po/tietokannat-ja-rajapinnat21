const express = require('express');
const router = express.Router();
const arviointi = require('../models/arviointi_model');

// Hae kaikki arvioinnit
router.get('/', function(req, res) {
    arviointi.getAll(function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Hae yksittäinen arviointi
router.get('/:id', function(req, res) {
    arviointi.getOne(req.params.id, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Lisää arviointi
router.post('/', function(req, res) {
    arviointi.add(req.body, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.status(201).json(result);
        }
    });
});

// Muokkaa arviointia
router.put('/:id', function(req, res) {
    arviointi.update(req.params.id, req.body, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

// Poista arviointi
router.delete('/:id', function(req, res) {
    arviointi.delete(req.params.id, function(err, result) {
        if (err) {
            res.status(500).json(err);
        } else {
            res.json(result);
        }
    });
});

module.exports = router;