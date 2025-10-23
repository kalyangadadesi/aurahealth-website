const express = require('express');
const cors = require('cors'); // <-- ADD THIS LINE
const app = express();
const database = require('./database.json');

app.use(cors()); // <-- AND ADD THIS LINE

app.get('/api/records/:id', (req, res) => {
    const recordId = parseInt(req.params.id);
    const record = database.medicalRecords.find(r => r.id === recordId);
    if (record) {
        res.json(record);
    } else {
        res.status(404).send('Record not found');
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});