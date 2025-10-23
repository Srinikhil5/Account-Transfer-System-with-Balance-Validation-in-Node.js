const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const transferRoutes = require('./routes/transferRoutes');
const User = require('./models/User'); // 👈 add this line

dotenv.config();
connectDB();

const app = express();
app.use(express.json());


app.post('/api/users', async (req, res) => {
  try {
    const { name, balance } = req.body;
    const user = new User({ name, balance });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.use('/api', transferRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
