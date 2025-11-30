import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.SPOON_KEY;

if (!API_KEY) {
  console.error('❌ ERROR: SPOON_KEY not found in environment variables');
  console.error('Please set SPOON_KEY in your environment or .env file');
  process.exit(1);
}

console.log('✅ Server starting on port:', PORT);

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Recipe API is running' });
});

// Get random recipes
app.get('/api/random', async (req, res) => {
  const { number = 4 } = req.query;

  try {
    const response = await axios.get(
      'https://api.spoonacular.com/recipes/random',
      {
        params: {
          number,
          apiKey: API_KEY,
        },
      }
    );
    
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching random recipes:', error.message);
    res.status(500).json({ 
      error: 'Error fetching recipes',
      details: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message 
    });
  }
});

// Search recipes
app.get('/api/search', async (req, res) => {
  const { query, number = 4 } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  try {
    const response = await axios.get(
      'https://api.spoonacular.com/recipes/complexSearch',
      {
        params: {
          query,
          number,
          apiKey: API_KEY,
        },
      }
    );
    
    res.json({ results: response.data.results });
  } catch (error) {
    console.error('Error searching recipes:', error.message);
    res.status(500).json({ 
      error: 'Error searching recipes',
      details: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

