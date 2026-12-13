const db = require('../database');

const opintojakso = {

    // Hae kaikki opintojaksot
    getAll: function(callback) {
        return db.query('SELECT * FROM Opintojakso', callback);
    },

    // Hae yksittäinen opintojakso
    getOne: function(id, callback) {
        return db.query(
            'SELECT * FROM Opintojakso WHERE idOpintojakso = ?',
            [id], callback
        );
    },

    // Lisää opintojakso
    add: function(data, callback) {
        return db.query(
            'INSERT INTO Opintojakso (Koodi, Laajuus, Nimi) VALUES (?, ?, ?)',
            [data.Koodi, data.Laajuus, data.Nimi],
            callback
        );
    },

    // Muokkaa opintojaksoa
    update: function(id, data, callback) {
        return db.query(
            'UPDATE Opintojakso SET Koodi = ?, Laajuus = ?, Nimi = ? WHERE idOpintojakso = ?',
            [data.Koodi, data.Laajuus, data.Nimi, id],
            callback
        );
    },

    // Poista opintojakso
    delete: function(id, callback) {
        return db.query(
            'DELETE FROM Opintojakso WHERE idOpintojakso = ?',
            [id], callback
        );
    }
};

module.exports = opintojakso;