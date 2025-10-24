# User Data Import API

This project implements an API that processes user data from a CSV file, normalizes it into a PostgreSQL database, and provides reporting capabilities.

## Project Overview

The API accepts user data in CSV format with nested properties and converts it into a normalized database structure. It also includes an age distribution reporting feature.

### CSV Data Format

The input CSV file should contain the following fields:
```csv
name.firstName, name.lastName, age, address.line1, address.line2, address.city, address.state, gender
```

Example row:
```csv
Rohit, Prasad, 35, A-563 Rakshak Society, New Pune Road, Pune, Maharashtra, male
```

### JSON Object Representation

The data is internally processed as JSON objects with the following structure:
```json
{
  "name": {
    "firstName": "Rohit",
    "lastName": "Prasad"
  },
  "age": 35,
  "address": {
    "line1": "A-563 Rakshak Society",
    "line2": "New Pune Road",
    "city": "Pune",
    "state": "Maharashtra"
  },
  "gender": "male"
}
```

## Database Design

The data is stored in a normalized structure using three tables:

1. `users` - Core user information
   - id (Primary Key)
   - age
   - gender
   - created_at

2. `user_names` - User name information
   - id (Primary Key)
   - user_id (Foreign Key)
   - first_name
   - last_name

3. `user_addresses` - User address information
   - id (Primary Key)
   - user_id (Foreign Key)
   - line1
   - line2
   - city
   - state

## API Endpoints

- `POST /api/import` - Import users from CSV file
- `POST /api/users` - Add a single user manually

## Reports

### Age Distribution Report

The system includes a report that shows the age distribution of users across different age groups:

- < 20 years
- 20 to 40 years
- 40 to 60 years
- > 60 years

To generate the age distribution report:
```bash
node reports/ageDistributionReport.js
```

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- pg (Node PostgreSQL client)

## Project Structure

```
├── index.js           # Database connection setup
├── server.js          # Express server setup
├── tables.js          # Database table creation
├── userRoutes.js      # API route handlers
├── userservice.js     # User data processing logic
└── reports/
    └── ageDistributionReport.js  # Age distribution reporting
```