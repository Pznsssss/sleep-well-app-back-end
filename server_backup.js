require('dotenv').config(); // ⬅️ Load .env file

const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const authRoutes = require('./routes/auth');
const port = process.env.PORT || 5000;

// Supabase client
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.use(cors());
app.use(express.json());

// Routing autentikasi
app.use('/api/auth', authRoutes);

// Endpoint untuk ambil data sensor terbaru dari Supabase
app.get('/api/sensor/latest', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('sleep_monitoring') // Ganti dengan nama tabel yang sesuai
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(1);

    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ message: 'No data found' });

    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server berjalan di port ${port}`);
});
