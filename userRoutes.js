const express = require('express');
const router = express.Router();
const { insertUser } = require('./userservice');
const { processCsvFile } = require('./utils/csvParser');

router.post('/import', async (req, res) =>
{
    try
    {
        const users = await processCsvFile('./users.csv');

        for (const user of users)
        {
            await insertUser(user);
        }

        res.status(200).json({ message: 'CSV imported successfully', count: users.length });
    }
    catch (error)
    {
        res.status(500).json({ error: error.message });
    }
});

router.post('/users', async (req, res) =>
{
    try
    {
        const userData = req.body;
        const result = await insertUser(userData);

        if (result.success)
        {
            res.status(201).json(result);
        }
        else
        {
            res.status(400).json(result);
        }
    }
    catch (error)
    {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;