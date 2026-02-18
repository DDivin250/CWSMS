const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all packages
router.get('/', (req, res) => {
    db.query('SELECT * FROM Package', (err, results) => {
        if (err) res.status(500).json(err);
        else res.json(results);
    });
});

// Insert Package
router.post('/', (req, res) => {
    const { PackageName, PackageDescription, PackagePrice } = req.body;
    db.query('INSERT INTO Package SET ?', { PackageName, PackageDescription, PackagePrice }, (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Package added successfully' });
    });
});

// Update Package
router.put('/:packageNumber', (req, res) => {
    const { PackageName, PackageDescription, PackagePrice } = req.body;
    db.query('UPDATE Package SET PackageName=?, PackageDescription=?, PackagePrice=? WHERE PackageNumber=?', 
             [PackageName, PackageDescription, PackagePrice, req.params.packageNumber], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Package updated successfully' });
    });
});

// Delete Package
router.delete('/:packageNumber', (req, res) => {
    db.query('DELETE FROM Package WHERE PackageNumber=?', [req.params.packageNumber], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Package deleted successfully' });
    });
});

module.exports = router;
