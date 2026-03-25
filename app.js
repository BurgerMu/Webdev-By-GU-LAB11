const express = require('express');
const mysql = require('mysql2');
const path = require('path');
require('dotenv').config(); 
const app = express();

const router = express.Router()
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

const port = process.env.PORT;


const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});


db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log(`Connected DB: ${process.env.DB_NAME}`);
});

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'html', 'search.html'));
});

router.post('/form-submit', (req, res) => {
    
    console.log(req.body)
    const searchText = req.body.search_value;

    console.log(`Choice of search: ${req.method}`);
    console.log(`Text submitted: ${searchText}`);

    let dbColumn = '';
   
    if (searchType === 'ID' || searchType === 'id') {
        dbColumn = 'emp_num';
    } else {
        dbColumn = 'emp_firstname';
    }

    const sqlCommand = `SELECT * FROM Professor WHERE ${dbColumn} = ?`;

    db.query(sqlCommand, [searchText], (err, results) => {
        if (err) {
            console.error("Error running query:", err);
            return res.send("Error searching database.");
        }


        if (results.length > 0) {
           
            console.log("Result found:", results);
            
            res.send(`Search Result: ${JSON.stringify(results[0])}`); 
            
        } else {
 
            console.log("Result: Professor not found.");
            

            res.sendFile(path.join(__dirname, 'html', 'notfound.html'));
        }
    });
});
app.listen(port, () => {
    console.log(`Server listening on port: ${port}`);
});