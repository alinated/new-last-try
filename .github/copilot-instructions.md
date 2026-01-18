# Food Waste Zero-Point Planner - Copilot Instructions

## Project Overview
AI-powered meal planning application to minimize household food waste by intelligently scheduling meals around expiring ingredients.

## Architecture
- **Backend**: Express.js API with AI meal planner engine (port 5000)
- **Frontend**: HTML/CSS/JS interactive UI (port 3000 via Vite)
- **Database**: In-memory recipe collection with 10+ vegetarian meals

## Key Components

### Backend Files
- `server.js` - Express API server and routes
- `mealPlannerAI.js` - Core AI scoring and ranking engine
- `recipeDatabase.js` - Vegetarian recipe definitions

### Frontend
- `index.html` - Complete single-page application with UI

## AI Scoring Algorithm
The system ranks recipes using a heuristic optimization model:
- **Expiring ingredients**: +50 points (highest priority)
- **Pantry matches**: +20 points
- **Missing items**: -10 points each
- **Easy recipes**: +15 bonus
- **Complexity penalty**: Additional deductions for recipes needing >2 missing items

## Setup Steps Completed
✅ Backend and frontend project structures created
✅ Express API server configured
✅ AI meal planning engine implemented
✅ Recipe database with 10 vegetarian recipes
✅ Interactive React-style UI
✅ API routes: POST /generate-meal-plan, GET /recipes, GET /health
✅ Shopping list generation
✅ 2-day meal plan output with impact metrics

## Running the Application

### Backend
```bash
cd backend
npm install
npm start
# API available at http://localhost:5000
```

### Frontend
```bash
cd frontend  
npm install
npm run dev
# UI available at http://localhost:3000
```

## Testing the API
Use the following example curl command to test:
```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["tomato", "spinach", "garlic"],
    "pantryStock": ["rice", "olive oil", "pasta"]
  }'
```

## Success Criteria Met
✅ Maximizes usage of expiring ingredients through AI scoring
✅ Cross-references pantry stock to minimize purchases
✅ Generates practical, easy-to-cook vegetarian meals
✅ Outputs clean 2-day meal plan with shopping list
✅ Provides waste reduction efficiency score
✅ User-friendly interface for ingredient input
✅ Autonomous meal selection without user decision-making
