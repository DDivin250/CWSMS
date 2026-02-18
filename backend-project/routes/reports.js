const express = require('express');
const router = express.Router();
const db = require('../db');

// Generate Bill (for a ServicePackage)
router.get('/bill/:recordNumber', (req, res) => {
    const query = `
        SELECT sp.RecordNumber, c.PlateNumber, c.CarType, c.CarSize, c.DriverName, c.PhoneNumber,
               p.PackageName, p.PackageDescription, p.PackagePrice, pay.AmountPaid, pay.PaymentDate
        FROM ServicePackage sp
        JOIN Car c ON sp.PlateNumber = c.PlateNumber
        JOIN Package p ON sp.PackageNumber = p.PackageNumber
        LEFT JOIN Payment pay ON sp.RecordNumber = pay.RecordNumber
        WHERE sp.RecordNumber = ?
    `;
    db.query(query, [req.params.recordNumber], (err, results) => {
        if (err) res.status(500).json(err);
        else if (results.length === 0) res.status(404).json({ message: 'Record not found' });
        else res.json(results[0]);
    });
});

// Daily Reports
router.get('/daily/:date', (req, res) => {
    const query = `
        SELECT c.PlateNumber, p.PackageName, p.PackageDescription, pay.AmountPaid, pay.PaymentDate
        FROM ServicePackage sp
        JOIN Car c ON sp.PlateNumber = c.PlateNumber
        JOIN Package p ON sp.PackageNumber = p.PackageNumber
        JOIN Payment pay ON sp.RecordNumber = pay.RecordNumber
        WHERE DATE(pay.PaymentDate) = ?
    `;
    db.query(query, [req.params.date], (err, results) => {
        if (err) res.status(500).json(err);
        else res.json(results);
    });
});

// Get all service records for bill selection
router.get('/service-records', (req, res) => {
    const query = `
        SELECT sp.RecordNumber, sp.ServiceDate, c.PlateNumber, c.DriverName, p.PackageName
        FROM ServicePackage sp
        JOIN Car c ON sp.PlateNumber = c.PlateNumber
        JOIN Package p ON sp.PackageNumber = p.PackageNumber
    `;
    db.query(query, (err, results) => {
        if (err) res.status(500).json(err);
        else res.json(results);
    });
});

module.exports = router;
