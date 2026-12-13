const mysql = require('mysql2');

const connection = mysql.createPool({
    host: '127.0.0.1',
    port: 3306,
    user: 'opintouser',
    password: 'xxxxx',
    database: 'arviointitietokanta',
    allowPublicKeyRetrieval: true
});

module.exports = connection;

