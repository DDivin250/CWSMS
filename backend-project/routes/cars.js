const express = require('express');
const router = express.Router();
const db = require('../db'); // You'll need to create a db connection file

// Get all cars
router.get('/', (req, res) => {
    db.query('SELECT * FROM Car', (err, results) => {
        if (err) res.status(500).json(err);
        else res.json(results);
    });
});

// Insert Car
router.post('/', (req, res) => {
    const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;
    db.query('INSERT INTO Car SET ?', { PlateNumber, CarType, CarSize, DriverName, PhoneNumber }, (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Car added successfully' });
    });
});

// Update Car
router.put('/:plateNumber', (req, res) => {
    const { CarType, CarSize, DriverName, PhoneNumber } = req.body;
    db.query('UPDATE Car SET CarType=?, CarSize=?, DriverName=?, PhoneNumber=? WHERE PlateNumber=?', 
             [CarType, CarSize, DriverName, PhoneNumber, req.params.plateNumber], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Car updated successfully' });
    });
});

// Delete Car
router.delete('/:plateNumber', (req, res) => {
    db.query('DELETE FROM Car WHERE PlateNumber=?', [req.params.plateNumber], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Car deleted successfully' });
    });
});

module.exports = router;
