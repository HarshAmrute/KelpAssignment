const pool = require('./index');

async function createTables() 
{
    const client = await pool.connect();

    try
    {
        await client.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                age INTEGER,
                gender VARCHAR(20),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS user_names(
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                first_name VARCHAR(100),
                last_name VARCHAR(100)
            )
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS user_addresses(
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                line1 VARCHAR(200),
                line2 VARCHAR(200),
                city VARCHAR(100),
                state VARCHAR(100)
            )
        `);
        console.log('Tables created successfully');
    }
    catch (err)
    {
        console.error('Error creating tables', err);
    }
    finally
    {
        client.release();
    }
}

module.exports = {createTables};