const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');


const app = express();
const PORT = 5000;

const userRoutes = require('./routes/userRoutes');
// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


