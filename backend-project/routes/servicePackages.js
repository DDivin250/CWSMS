const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all ServicePackages with joined data
router.get('/', (req, res) => {
    const query = `
        SELECT sp.RecordNumber, sp.PlateNumber, sp.PackageNumber, sp.ServiceDate,
               c.CarType, c.CarSize, c.DriverName, c.PhoneNumber,
               p.PackageName, p.PackageDescription, p.PackagePrice,
               pay.AmountPaid, pay.PaymentDate
        FROM ServicePackage sp
        JOIN Car c ON sp.PlateNumber = c.PlateNumber
        JOIN Package p ON sp.PackageNumber = p.PackageNumber
        LEFT JOIN Payment pay ON sp.RecordNumber = pay.RecordNumber
    `;
    db.query(query, (err, results) => {
        if (err) res.status(500).json(err);
        else res.json(results);
    });
});

// Insert ServicePackage
router.post('/', (req, res) => {
    const { PlateNumber, PackageNumber, ServiceDate } = req.body;
    db.query('INSERT INTO ServicePackage SET ?', { PlateNumber, PackageNumber, ServiceDate }, (err, result) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'ServicePackage added successfully', RecordNumber: result.insertId });
    });
});

// Update ServicePackage
router.put('/:id', (req, res) => {
    const { PlateNumber, PackageNumber, ServiceDate } = req.body;
    db.query('UPDATE ServicePackage SET PlateNumber=?, PackageNumber=?, ServiceDate=? WHERE RecordNumber=?', 
             [PlateNumber, PackageNumber, ServiceDate, req.params.id], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'ServicePackage updated successfully' });
    });
});

// Delete ServicePackage
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM ServicePackage WHERE RecordNumber=?', [req.params.id], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'ServicePackage deleted successfully' });
    });
});

module.exports = router;
