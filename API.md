# Food Waste Zero-Point Planner - API Documentation

## Overview
The Food Waste Zero-Point Planner uses a heuristic AI algorithm to generate optimal meal plans based on expiring ingredients and available pantry items. This document describes all API endpoints and their usage.

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### 1. Health Check
**Purpose**: Verify the API is running

**Endpoint**: `GET /health`

**Response**:
```json
{
  "status": "AI Meal Planner is running"
}
```

---

### 2. Generate Meal Plan
**Purpose**: Generate a 2-day AI-optimized meal plan

**Endpoint**: `POST /generate-meal-plan`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "priorityIngredients": [
    "tomato",
    "spinach", 
    "garlic"
  ],
  "pantryStock": [
    "rice",
    "olive oil",
    "pasta",
    "salt"
  ]
}
```

**Parameters**:
- `priorityIngredients` (required, Array): Items that are expiring soon. These get the highest weight in AI scoring
- `pantryStock` (optional, Array): Items already available at home

**Response**:
```json
{
  "success": true,
  "mealPlan": {
    "day1": {
      "date": "2026-01-17",
      "meals": [
        {
          "type": "Breakfast",
          "name": "Vegetable Stir-Fry",
          "prepTime": 20,
          "difficulty": "easy",
          "expiringItemsSaved": 3,
          "ingredients": [
            {
              "name": "bell pepper",
              "amount": 2,
              "unit": "whole"
            },
            {
              "name": "broccoli",
              "amount": 3,
              "unit": "cups"
            }
          ]
        }
      ]
    },
    "day2": {
      "date": "2026-01-18",
      "meals": [...]
    }
  },
  "impact": {
    "totalExpiringItemsSaved": 8,
    "itemsToShop": 5,
    "wasteReductionEfficiency": "72%"
  },
  "shoppingList": [
    {
      "name": "chicken broth",
      "priority": "normal"
    },
    {
      "name": "eggs",
      "priority": "normal"
    }
  ],
  "metadata": {
    "generatedAt": "2026-01-17T10:30:00.000Z",
    "priorityIngredientsProcessed": 3,
    "pantryItemsConsidered": 4
  }
}
```

**Response Fields**:

| Field | Type | Description |
|-------|------|-------------|
| `success` | Boolean | Whether the request was successful |
| `mealPlan` | Object | 2-day meal plan with breakfast and dinner |
| `mealPlan.day1` | Object | Day 1 meals with timestamps |
| `mealPlan.day1.meals[].type` | String | Meal type (Breakfast, Lunch, Dinner) |
| `mealPlan.day1.meals[].name` | String | Recipe name |
| `mealPlan.day1.meals[].prepTime` | Integer | Preparation time in minutes |
| `mealPlan.day1.meals[].difficulty` | String | Difficulty level (easy, medium, hard) |
| `mealPlan.day1.meals[].expiringItemsSaved` | Integer | Count of expiring ingredients used |
| `impact.totalExpiringItemsSaved` | Integer | Total expiring items used across all meals |
| `impact.itemsToShop` | Integer | Number of items to purchase |
| `impact.wasteReductionEfficiency` | String | Percentage of waste reduction (0-100%) |
| `shoppingList` | Array | Items needed to purchase |

---

### 3. Get All Recipes
**Purpose**: Retrieve all available recipes in the database

**Endpoint**: `GET /recipes`

**Response**:
```json
{
  "success": true,
  "totalRecipes": 10,
  "recipes": [
    {
      "id": 1,
      "name": "Vegetable Stir-Fry",
      "prepTime": 20,
      "difficulty": "easy",
      "category": "main"
    },
    {
      "id": 2,
      "name": "Tomato Pasta Primavera",
      "prepTime": 25,
      "difficulty": "easy",
      "category": "main"
    }
  ]
}
```

---

## AI Scoring Algorithm

The meal planning engine ranks recipes using the following scoring model:

### Points System
| Factor | Points | Notes |
|--------|--------|-------|
| Expiring ingredient used | +50 | Highest priority (main objective) |
| Pantry ingredient used | +20 | Available at home, no shopping needed |
| Missing ingredient | -10 | Required to purchase |
| Easy difficulty | +15 | Bonus for user convenience |
| >2 missing items | -8 per extra | Penalty for impractical recipes |

### Formula
```
Total Score = 50×expiringUsed + 20×pantryUsed - 10×missing + 15×isEasy - 8×(missing-2)
```

### Example Scoring
For recipe "Vegetable Stir-Fry" with inputs:
- Priority: [tomato, spinach, garlic]
- Pantry: [rice, olive oil]

```
Ingredients Analysis:
- bell pepper (2 used) → -10 (missing)
- broccoli (3 used) → -10 (missing)  
- onion (1 used) → -10 (missing)
- garlic (2 used) → +50 (expiring!)
- oil (2 tbsp) → +20 (pantry match)
- rice (2 cups) → +20 (pantry match)

Total Score = 50 + 20 + 20 - 30 + 15 = 75
```

---

## Example Usage

### cURL
```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["tomato", "spinach", "garlic"],
    "pantryStock": ["rice", "olive oil", "pasta"]
  }'
```

### JavaScript
```javascript
const response = await fetch('http://localhost:5000/api/generate-meal-plan', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    priorityIngredients: ['tomato', 'spinach', 'garlic'],
    pantryStock: ['rice', 'olive oil', 'pasta']
  })
});

const data = await response.json();
console.log(data.mealPlan);
```

### Python
```python
import requests
import json

url = 'http://localhost:5000/api/generate-meal-plan'
payload = {
    'priorityIngredients': ['tomato', 'spinach', 'garlic'],
    'pantryStock': ['rice', 'olive oil', 'pasta']
}

response = requests.post(url, json=payload)
data = response.json()
print(json.dumps(data, indent=2))
```

---

## Error Handling

### 400 Bad Request
```json
{
  "error": "At least one priority ingredient is required"
}
```

### 400 Validation Error
```json
{
  "error": "priorityIngredients and pantryStock must be arrays"
}
```

### 500 Server Error
```json
{
  "error": "Failed to generate meal plan",
  "details": "Error message details"
}
```

---

## Rate Limiting
Currently no rate limiting. In production, implement limits at:
- 100 requests/minute per IP
- 10 meals/day per user

---

## Best Practices

1. **Priority Ingredients**: Always include at least 1-2 items expiring soon
2. **Pantry Stock**: List common staples for better scoring
3. **Flexibility**: Accept the AI recommendations without filtering
4. **Variety**: Recipes are pre-selected for nutritional balance

---

## Recipe Database

### Available Categories
- **Soups**: Vegetable Soup, Lentil Soup
- **Salads**: Greek Salad with Feta
- **Main Dishes**: Stir-Fry, Pasta, Curry, Risotto, Frittata, Roasted Vegetables

All recipes are:
- ✅ Vegetarian
- ✅ 15-50 minutes prep time
- ✅ 2-4 servings
- ✅ Practical home cooking

---

## Limitations & Future Enhancements

### Current Limitations
- In-memory recipe database
- No user authentication
- No dietary preferences
- No ingredient quantity optimization

### Planned Features
- Database persistence (MongoDB/PostgreSQL)
- User accounts with saved preferences
- Dietary filtering (vegan, gluten-free, etc.)
- Cost optimization
- Weekly meal planning
- Inventory tracking
- Smart shopping list categorization
