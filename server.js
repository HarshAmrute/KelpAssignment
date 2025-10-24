const express = require('express');
const pool = require('./db/index');
const { createTables } = require('./db/tables');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api', userRoutes);

app.get('/', (req, res) =>
{
    res.send('User Import API is running...');
});

async function startServer()
{
    try
    {
        await createTables();

        app.listen(PORT, () =>
        {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    }
    catch (error)
    {
        console.error('Server failed to start:', error);
        await pool.end();
        process.exit(1);
    }
}

startServer();