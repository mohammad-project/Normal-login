const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors'); 
const app = express();
const PORT = 8080;

app.use(cors()); 
app.use(express.json()); 
app.use(express.static(__dirname));

app.post('/login', (req, res) => {
    const userData = req.body;

    
    fs.readFile('database.json', 'utf8', (err, data) => {
        let json = [];
        if (!err && data) {
            json = JSON.parse(data);
        }

       
        json.push({
            ...userData,
            id: Date.now()
        });

        fs.writeFile('database.json', JSON.stringify(json, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "failed", message: "Error writing file" });
            }
            
            console.log("Data saved to database.json");
            res.json({ status: "success", message: "Logged in and data saved!" });
        });
    });
});

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});