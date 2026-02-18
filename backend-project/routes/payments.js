const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all payments
router.get('/', (req, res) => {
    const query = `
        SELECT pay.PaymentNumber, pay.RecordNumber, pay.AmountPaid, pay.PaymentDate,
               c.PlateNumber, c.DriverName, p.PackageName
        FROM Payment pay
        JOIN ServicePackage sp ON pay.RecordNumber = sp.RecordNumber
        JOIN Car c ON sp.PlateNumber = c.PlateNumber
        JOIN Package p ON sp.PackageNumber = p.PackageNumber
    `;
    db.query(query, (err, results) => {
        if (err) res.status(500).json(err);
        else res.json(results);
    });
});

// Insert Payment
router.post('/', (req, res) => {
    const { RecordNumber, AmountPaid, PaymentDate } = req.body;
    db.query('INSERT INTO Payment SET ?', { RecordNumber, AmountPaid, PaymentDate }, (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Payment added successfully' });
    });
});

// Update Payment
router.put('/:paymentNumber', (req, res) => {
    const { RecordNumber, AmountPaid, PaymentDate } = req.body;
    db.query('UPDATE Payment SET RecordNumber=?, AmountPaid=?, PaymentDate=? WHERE PaymentNumber=?', 
             [RecordNumber, AmountPaid, PaymentDate, req.params.paymentNumber], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Payment updated successfully' });
    });
});

// Delete Payment
router.delete('/:paymentNumber', (req, res) => {
    db.query('DELETE FROM Payment WHERE PaymentNumber=?', [req.params.paymentNumber], (err) => {
        if (err) res.status(500).json(err);
        else res.json({ message: 'Payment deleted successfully' });
    });
});

module.exports = router;
