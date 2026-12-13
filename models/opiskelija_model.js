const db = require('../database');

const opiskelija = {

    // Hae kaikki opiskelijat
    getAll: function(callback) {
        return db.query('SELECT * FROM Opiskelija', callback);
    },

    // Hae yksittäinen opiskelija
    getOne: function(id, callback) {
        return db.query(
            'SELECT * FROM Opiskelija WHERE idOpiskelija = ?',
            [id], callback
        );
    },

    // Lisää uusi opiskelija
    add: function(data, callback) {
        return db.query(
            'INSERT INTO Opiskelija (Etunimi, Sukunimi, Osoite, Luokkatunnus) VALUES (?, ?, ?, ?)',
            [data.Etunimi, data.Sukunimi, data.Osoite, data.Luokkatunnus],
            callback
        );
    },

    // Muokkaa opiskelijaa
    update: function(id, data, callback) {
        return db.query(
            'UPDATE Opiskelija SET Etunimi = ?, Sukunimi = ?, Osoite = ?, Luokkatunnus = ? WHERE idOpiskelija = ?',
            [data.Etunimi, data.Sukunimi, data.Osoite, data.Luokkatunnus, id],
            callback
        );
    },

    // Poista opiskelija
    delete: function(id, callback) {
        return db.query(
            'DELETE FROM Opiskelija WHERE idOpiskelija = ?',
            [id], callback
        );
    }
};

module.exports = opiskelija;