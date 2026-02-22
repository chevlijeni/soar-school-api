require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Health route
app.get('/', (req, res) => {
  res.json({ status: 'API running' });
});


// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error(err));

// Routes
app.use('/auth', require('./src/routes/auth.routes'));
app.use('/schools', require('./src/routes/school.routes'));
app.use('/classrooms', require('./src/routes/classroom.routes'));
app.use('/students', require('./src/routes/student.routes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
