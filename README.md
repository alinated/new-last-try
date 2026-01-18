# Food Waste Zero-Point Planner

An AI-powered meal planning application designed to minimize household food waste by intelligently scheduling meals around expiring ingredients.

## 🎯 Mission

Transform food waste reduction from a user responsibility into an autonomous AI-driven system. By prioritizing expiring ingredients as hard constraints in the meal planning algorithm, the system generates optimal meal plans that maximize waste prevention while minimizing shopping needs.

## 🏗️ Architecture

### Backend
- **Express.js** REST API on `localhost:5000`
- **MealPlannerAI**: Core AI engine with heuristic optimization
- **RecipeDatabase**: 10+ vegetarian recipes with detailed ingredients
- **Scoring Algorithm**: Rule-based ranking system

### Frontend
- **HTML/CSS/JavaScript** interactive UI
- **Axios** for API communication
- **Real-time results display** with impact metrics
- Responsive design for all devices

## 🚀 Installation & Setup

### Prerequisites
- Node.js 14+ and npm
- Python 3.6+ (for simple HTTP server) OR npm packages installed

### Quick Start (Both Services)

#### Terminal 1 - Backend
```bash
cd backend
npm install
npm start
# API available at http://localhost:5000
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm install
# Option A: Using Python HTTP Server
python -m http.server 3000

# Option B: Using Node.js http-server
npx http-server -p 3000 --open

# Option C: Using Vite dev server
npm run dev
```

Then open your browser to **http://localhost:3000**

## 💡 How It Works

### Input
1. **Priority Ingredients**: Items expiring soon (highest weight in AI decision)
2. **Pantry Stock**: Available ingredients to minimize shopping

### AI Scoring Model
- **Expiring Usage**: +50 points per expiring ingredient used
- **Pantry Match**: +20 points per available ingredient
- **Missing Items**: -10 points per missing ingredient
- **Easy Prep**: +15 bonus for easy recipes
- **Complexity Penalty**: Extra penalties for recipes needing >2 missing items

### Output
- **2-Day Meal Plan**: 4 meals ranked by waste optimization
- **Impact Summary**: 
  - Expiring items saved
  - Items to purchase
  - Waste reduction efficiency (%)
- **Minimal Shopping List**: Only essential missing items

## 🥗 Meal Categories

All recipes are **vegetarian** with varying difficulty levels:
- Salads & Fresh
- Soups
- Main Dishes
- Breakfast

## 📊 Success Metrics

✅ Maximizes expiring ingredient usage  
✅ Minimizes shopping requirements  
✅ Generates practical, easy-to-cook meals  
✅ Provides clear waste reduction score  

## 🔧 API Endpoints

### `POST /api/generate-meal-plan`
Generate optimal meal plan

**Request:**
```json
{
  "priorityIngredients": ["tomato", "spinach", "garlic"],
  "pantryStock": ["rice", "olive oil", "pasta"]
}
```

**Response:**
```json
{
  "success": true,
  "mealPlan": { ... },
  "impact": {
    "totalExpiringItemsSaved": 5,
    "itemsToShop": 3,
    "wasteReductionEfficiency": "85%"
  },
  "shoppingList": [ ... ]
}
```

### `GET /api/recipes`
List all available recipes

### `GET /api/health`
Check API status

## 🛠️ Development

### Key Files
- `backend/mealPlannerAI.js`: Core scoring & ranking logic
- `backend/recipeDatabase.js`: Recipe definitions
- `backend/server.js`: Express API
- `frontend/index.html`: Complete UI application

### Extending Recipes
Add new recipes in `recipeDatabase.js`:
```javascript
{
  id: 11,
  name: "Recipe Name",
  prepTime: 30,
  servings: 4,
  ingredients: [ ... ],
  difficulty: "easy",
  category: "main"
}
```

## 📦 Deployment

### Docker (Optional)
Create `Dockerfile` for containerization

### Cloud Platforms
- Heroku: Deploy backend on `PORT` env variable
- Vercel: Deploy frontend as static site
- AWS/GCP: Full-stack deployment

## 🤝 Contributing

Improvements welcome! Potential enhancements:
- Dietary preference filtering (vegan, gluten-free)
- User preference learning
- Real-time inventory sync
- Recipe difficulty scaling
- Cost optimization

## 📄 License

MIT License - feel free to use and modify

---

**Built with ❤️ to reduce food waste**
