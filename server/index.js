const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/projects', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'The Last Chapter',
      type: 'films',
      genre: 'Drama',
      year: 2025,
      label: 'FEATURE FILM',
      image: '/images/ChatGPT Image Aug 14, 2026, 01_35_12 PM.png',
    },
    {
      id: 2,
      title: 'Shadows Within',
      type: 'web-series',
      genre: 'Thriller',
      year: 2024,
      label: 'WEB SERIES',
      image: '/images/ChatGPT Image Aug 14, 2026, 01_42_31 PM.png',
    },
    {
      id: 3,
      title: 'Ride of Freedom',
      type: 'films',
      genre: 'Action',
      year: 2025,
      label: 'SHORT FILM',
      image: '/images/ChatGPT Image Aug 14, 2026, 01_47_12 PM.png',
    },
    {
      id: 4,
      title: 'Ignite the Spark',
      type: 'ad-films',
      genre: 'Brand Campaign',
      year: 2025,
      label: 'AD FILM',
      image: '/images/ChatGPT Image Aug 14, 2026, 01_50_39 PM.png',
    },
  ]);
});

app.get('/api/team', (req, res) => {
  res.json([
    {
      id: 1,
      name: 'Himanshu Vashirav',
      role: 'Founder & Producer',
      image: '/images/ChatGPT Image Aug 14, 2026, 01_56_40 PM.png',
    },
    {
      id: 2,
      name: 'Bharat Vashirav',
      role: 'Creative Director',
      image: '/images/ChatGPT Image Aug 14, 2026, 01_58_55 PM.png',
    },
    {
      id: 3,
      name: 'Priya Sharma',
      role: 'Producer',
      image: '/images/ChatGPT Image Aug 14, 2026, 02_01_28 PM.png',
    },
    {
      id: 4,
      name: 'Rohit Mehta',
      role: 'Head of Production',
      image: '/images/ChatGPT Image Aug 14, 2026, 02_02_43 PM.png',
    },
  ]);
});

app.get('/api/stats', (req, res) => {
  res.json([
    { label: 'Projects Completed', value: 25 },
    { label: 'Happy Clients', value: 50 },
    { label: 'Awards & Recognitions', value: 15 },
    { label: 'Years of Excellence', value: 5 },
  ]);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Vayu Productions API is running' });
});

app.listen(PORT, () => {
  console.log(`🎬 Vayu Productions server running on http://localhost:${PORT}`);
});
