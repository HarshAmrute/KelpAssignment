const pool = require('../index');

async function generateAgeDistributionReport() {
    const client = await pool.connect();

    try {
        const result = await client.query(`
            WITH age_groups AS (
                SELECT 
                    CASE 
                        WHEN age < 20 THEN '<20'
                        WHEN age BETWEEN 20 AND 40 THEN '20 to 40'
                        WHEN age BETWEEN 41 AND 60 THEN '40 to 60'
                        ELSE '>60'
                    END as age_group,
                    COUNT(*) as count,
                    COUNT(*) * 100.0 / (SELECT COUNT(*) FROM users) as percentage
                FROM users
                GROUP BY 
                    CASE 
                        WHEN age < 20 THEN '<20'
                        WHEN age BETWEEN 20 AND 40 THEN '20 to 40'
                        WHEN age BETWEEN 41 AND 60 THEN '40 to 60'
                        ELSE '>60'
                    END
                ORDER BY 
                    CASE age_group
                        WHEN '<20' THEN 1
                        WHEN '20 to 40' THEN 2
                        WHEN '40 to 60' THEN 3
                        WHEN '>60' THEN 4
                    END
            )
            SELECT age_group, ROUND(percentage::numeric, 2) as percentage
            FROM age_groups;
        `);

        console.log('\nAge Distribution Report');
        console.log('=====================');
        console.log('Age-Group    % Distribution');
        console.log('---------------------------');
        
        result.rows.forEach(row => {
            console.log(`${row.age_group.padEnd(12)} ${row.percentage}%`);
        });

    } catch (error) {
        console.error('Error generating age distribution report:', error);
    } finally {
        client.release();
    }
}

// Run the report
generateAgeDistributionReport().catch(console.error);