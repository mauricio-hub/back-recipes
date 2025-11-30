import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.SPOON_KEY || 'ebbeb0276e154ffab276d28ae8ff07bb';

console.log('✅ API Key loaded:', API_KEY.substring(0, 8) + '...');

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
    
    console.log('Random recipes fetched:', response.data.recipes?.length || 0);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching random recipes:', error.message);
    res.status(500).json({ 
      error: 'Error fetching recipes',
      details: error.message 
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
    
    console.log('Search results:', response.data.results?.length || 0);
    res.json({ results: response.data.results });
  } catch (error) {
    console.error('Error searching recipes:', error.message);
    res.status(500).json({ 
      error: 'Error searching recipes',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

