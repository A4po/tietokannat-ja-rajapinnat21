const db = require('../database');

const arviointi = {

    // Hae kaikki arvioinnit
    getAll: function(callback) {
        return db.query('SELECT * FROM Arviointi', callback);
    },

    // Hae yksittäinen arviointi
    getOne: function(id, callback) {
        return db.query(
            'SELECT * FROM Arviointi WHERE idArviointi = ?',
            [id], callback
        );
    },

    // Lisää arviointi
    add: function(data, callback) {
        return db.query(
            'INSERT INTO Arviointi (Paivamaara, Arvosana, idOpiskelija, idOpintojakso) VALUES (?, ?, ?, ?)',
            [data.Paivamaara, data.Arvosana, data.idOpiskelija, data.idOpintojakso],
            callback
        );
    },

    // Muokkaa arviointia
    update: function(id, data, callback) {
        return db.query(
            'UPDATE Arviointi SET Paivamaara = ?, Arvosana = ?, idOpiskelija = ?, idOpintojakso = ? WHERE idArviointi = ?',
            [data.Paivamaara, data.Arvosana, data.idOpiskelija, data.idOpintojakso, id],
            callback
        );
    },

    // Poista arviointi
    delete: function(id, callback) {
        return db.query(
            'DELETE FROM Arviointi WHERE idArviointi = ?',
            [id], callback
        );
    }
};

module.exports = arviointi;