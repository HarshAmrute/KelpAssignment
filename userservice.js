const pool = require('../db/index');

async function insertUser(userData)
{
    const client = await pool.connect();

    try
    {
        await client.query('BEGIN');

        const userResult = await client.query(
            'INSERT INTO users (age, gender) VALUES ($1, $2) RETURNING id',
            [userData.age, userData.gender]
        );

        const userId = userResult.rows[0].id;

        await client.query(
            'INSERT INTO user_names (user_id, first_name, last_name) VALUES ($1, $2, $3)',
            [userId, userData.name.firstName, userData.name.lastName]
        );

        await client.query(
            'INSERT INTO user_addresses (user_id, line1, line2, city, state) VALUES ($1, $2, $3, $4, $5)',
            [userId, userData.address.line1, userData.address.line2, userData.address.city, userData.address.state]
        );

        await client.query('COMMIT');
        return { success: true, id: userId };
    }
    catch (error)
    {
        await client.query('ROLLBACK');
        console.error('Error inserting user:', error);
        return { success: false, error: error.message };
    }
    finally
    {
        client.release();
    }
}

module.exports = { insertUser };