# 📚 Recipe Implementation Guide - How to Make & Customize Recipes

## Complete Guide to Recipe System

This guide explains how to add, customize, and extend your recipe feature in the Food Waste Zero-Point Planner.

---

## Part 1: Recipe Data Structure

### Recipe Object Template

Every recipe in your system follows this structure:

```javascript
{
  id: 1,                                    // Unique ID (increment for each new recipe)
  name: 'Recipe Name',                      // Display name
  cuisine: 'Italian',                       // Cuisine type (Italian, Indian, Asian, etc.)
  difficulty: 'easy',                       // Level: easy, medium, hard
  prepTime: 10,                             // Preparation time in minutes
  cookTime: 15,                             // Cooking time in minutes
  servings: 4,                              // Number of servings
  rating: 4.8,                              // Star rating (0-5)
  reviews: 156,                             // Number of reviews
  calories: 450,                            // Calories per serving
  description: 'Short description...',      // One-line description
  image: 'https://image-url.jpg',          // Image URL (Unsplash, local, etc.)
  
  ingredients: [                            // List of ingredients
    { name: 'pasta', quantity: 400, unit: 'g' },
    { name: 'tomato', quantity: 6, unit: 'pcs' }
  ],
  
  instructions: [                           // Step-by-step cooking instructions
    'Step 1 text...',
    'Step 2 text...'
  ],
  
  tips: [                                   // Chef tips and tricks
    'Tip 1...',
    'Tip 2...'
  ],
  
  tags: ['vegetarian', 'quick', 'italian'],  // Search/filter tags
  
  nutritionPerServing: {                    // Nutrition facts
    protein: 14,      // grams
    carbs: 72,        // grams
    fat: 8,           // grams
    fiber: 4          // grams
  }
}
```

---

## Part 2: Adding New Recipes

### Step 1: Edit recipeDatabase.js

Open `backend/recipeDatabase.js` and add your new recipe to the array:

```javascript
const recipes = [
  // Existing recipes...
  
  {
    id: 11,  // Next available ID
    name: 'Creamy Tomato Soup',
    cuisine: 'European',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    rating: 4.6,
    reviews: 89,
    calories: 220,
    description: 'Smooth and creamy tomato soup perfect for lunch',
    image: 'https://images.unsplash.com/photo-1547592166-7aae4d755744?w=400',
    
    ingredients: [
      { name: 'tomato', quantity: 800, unit: 'g' },
      { name: 'heavy cream', quantity: 200, unit: 'ml' },
      { name: 'onion', quantity: 1, unit: 'pcs' },
      { name: 'garlic', quantity: 2, unit: 'cloves' },
      { name: 'vegetable broth', quantity: 500, unit: 'ml' },
      { name: 'olive oil', quantity: 2, unit: 'tbsp' },
      { name: 'salt', quantity: 1, unit: 'tsp' }
    ],
    
    instructions: [
      'Heat olive oil in a large pot',
      'Sauté diced onion and garlic until soft',
      'Add tomatoes and vegetable broth',
      'Simmer for 15 minutes',
      'Blend until smooth using an immersion blender',
      'Stir in heavy cream',
      'Season with salt and serve hot'
    ],
    
    tips: [
      'Use canned San Marzano tomatoes for consistency',
      'Blend carefully - soup is hot',
      'Add fresh basil before serving for aroma'
    ],
    
    tags: ['vegetarian', 'soup', 'creamy', 'comfort-food'],
    
    nutritionPerServing: {
      protein: 4,
      carbs: 18,
      fat: 12,
      fiber: 3
    }
  }
];
```

### Step 2: Find Recipe Images

Great free sources for recipe images:

- **Unsplash**: https://unsplash.com (search "food")
- **Pexels**: https://www.pexels.com (search "recipe")
- **Pixabay**: https://pixabay.com (search "cooking")

**Copy the image URL** and paste in the `image` field.

### Step 3: Restart Backend

```bash
cd backend
npm start
```

The new recipe will appear immediately! ✅

---

## Part 3: Customizing Recipe Cards

### Edit Card Layout (frontend/index.html)

Find the recipe card display section around line 1538:

```javascript
// Current card displays:
// - Recipe name
// - Cuisine badge
// - Difficulty badge
// - Time, servings, calories
// - Rating

// To add a new field to cards, modify the template:
<div class="recipe-card" ...>
  <img src="${recipe.image}">
  <div style="padding: 15px;">
    <h3>${recipe.name}</h3>
    
    <!-- ADD NEW FIELD HERE -->
    <div style="color: #666; margin: 10px 0;">
      <span>🌶️ Spice Level: ${recipe.spiceLevel}</span>
    </div>
    
    <!-- Existing badges -->
    <div style="display: flex; gap: 10px;">
      <span>${recipe.cuisine}</span>
      <span>${recipe.difficulty}</span>
    </div>
  </div>
</div>
```

---

## Part 4: Adding Custom Properties

Want to add new recipe properties? Here's how:

### Example: Add Spice Level

1. **Update recipe object**:
```javascript
{
  id: 11,
  name: 'Creamy Tomato Soup',
  spiceLevel: 'mild',  // NEW FIELD
  // ... rest of recipe
}
```

2. **Display in card**:
```javascript
<span style="color: #ff6b6b;">🌶️ ${recipe.spiceLevel}</span>
```

3. **Show in modal**:
```javascript
<div style="color: #333; margin: 10px 0;">
  <strong>Spice Level:</strong> ${recipe.spiceLevel}
</div>
```

---

## Part 5: Adding New Filters

### Add Cuisine Filter (Already Exists!)

```javascript
// In frontend, the cuisine filter works like this:
<select id="cuisineFilter">
  <option value="">All Cuisines</option>
  <option value="Italian">Italian</option>
  <option value="Indian">Indian</option>
  <!-- Add more cuisines as you add recipes -->
</select>
```

### Add New Filter: Vegetarian/Vegan

1. **Add property to recipes**:
```javascript
{
  id: 1,
  name: 'Simple Tomato Pasta',
  dietary: 'vegetarian',  // NEW
  // ... rest
}
```

2. **Add filter UI** (after timeFilter in index.html):
```javascript
<select id="dietaryFilter" style="padding: 10px; ...">
  <option value="">All Diets</option>
  <option value="vegetarian">Vegetarian</option>
  <option value="vegan">Vegan</option>
  <option value="gluten-free">Gluten-Free</option>
</select>
```

3. **Update filterRecipes() function**:
```javascript
function filterRecipes() {
  const cuisine = document.getElementById('cuisineFilter').value;
  const difficulty = document.getElementById('difficultyFilter').value;
  const maxTime = document.getElementById('timeFilter').value;
  const dietary = document.getElementById('dietaryFilter').value;  // NEW
  
  let filtered = allRecipes;
  
  if (cuisine) {
    filtered = filtered.filter(r => r.cuisine === cuisine);
  }
  
  if (difficulty) {
    filtered = filtered.filter(r => r.difficulty === difficulty);
  }
  
  if (maxTime) {
    filtered = filtered.filter(r => (r.prepTime + r.cookTime) <= parseInt(maxTime));
  }
  
  if (dietary) {
    filtered = filtered.filter(r => r.dietary === dietary);  // NEW
  }
  
  displayRecipes(filtered);
}
```

---

## Part 6: Styling Recipe Components

### Change Recipe Card Colors

In `displayRecipes()` function:

```javascript
// Current difficulty colors:
${recipe.difficulty === 'easy' ? '#e8f5e9' : 
  recipe.difficulty === 'medium' ? '#fff3e0' : 
  '#ffebee'}

// Change to custom colors:
${recipe.difficulty === 'easy' ? '#d4edda' :      // Green
  recipe.difficulty === 'medium' ? '#fff3cd' :    // Yellow
  '#f8d7da'}                                       // Red
```

### Customize Modal Styling

In `openRecipeDetail()` function:

```javascript
// Change modal background:
background: rgba(0,0,0,0.9);  // Darker
// or
background: rgba(102,126,234,0.5);  // Your brand color

// Change modal width:
max-width: 900px;  // Wider
// or
max-width: 600px;  // Narrower

// Change text colors:
color: #667eea;  // Your brand purple
// or
color: #ff6b6b;  // Red
```

---

## Part 7: Backend Recipe API Endpoints

### Get All Recipes

```bash
GET http://localhost:5000/api/recipes

# With filters:
GET http://localhost:5000/api/recipes?cuisine=Italian&difficulty=easy&maxTime=30

# Response:
{
  "success": true,
  "total": 5,
  "recipes": [...]
}
```

### Get Single Recipe

```bash
GET http://localhost:5000/api/recipes/1

# Response:
{
  "success": true,
  "recipe": { ... full recipe data ... }
}
```

### Test in Backend (server.js)

```javascript
app.get('/api/recipes', (req, res) => {
  try {
    const { cuisine, difficulty, maxTime } = req.query;
    
    let filtered = recipes;
    
    // Add your custom filters here
    if (cuisine) {
      filtered = filtered.filter(r => r.cuisine.toLowerCase() === cuisine.toLowerCase());
    }
    
    if (difficulty) {
      filtered = filtered.filter(r => r.difficulty === difficulty);
    }
    
    if (maxTime) {
      filtered = filtered.filter(r => (r.prepTime + r.cookTime) <= parseInt(maxTime));
    }
    
    res.json({
      success: true,
      total: filtered.length,
      recipes: filtered
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## Part 8: Performance Tips

### Optimize Images

- Keep image URLs under 200 bytes
- Use Unsplash URLs directly (they're optimized)
- Crop images to 16:9 aspect ratio
- Resize to 400x225px before uploading

### Limit Recipe Display

```javascript
// Show only first 12 recipes to load faster:
displayRecipes(allRecipes.slice(0, 12));
```

### Cache Recipes

```javascript
// Already done! Recipes load once and cache in allRecipes variable
let allRecipes = [];  // Stores recipes in memory

async function loadRecipes() {
  if (allRecipes.length > 0) {
    return;  // Use cached recipes
  }
  // Fetch if empty
}
```

---

## Part 9: Recipe Management Checklist

When adding recipes, verify:

- ✅ Unique ID number
- ✅ Recipe name is descriptive
- ✅ Valid cuisine type
- ✅ Difficulty: easy, medium, or hard
- ✅ Realistic prep/cook times
- ✅ Serving size (usually 2-6)
- ✅ Rating between 0-5
- ✅ Review count (can be estimated)
- ✅ Calorie count per serving
- ✅ Descriptive 1-line summary
- ✅ Working image URL
- ✅ 5-10 ingredients with quantities
- ✅ 5-8 cooking instructions
- ✅ 2-3 helpful tips
- ✅ Relevant tags
- ✅ Nutrition facts (protein, carbs, fat, fiber)

---

## Part 10: Common Customizations

### Change Number of Recipes Displayed Per Row

In `index.html` around line 757:

```javascript
// Current (auto-fill):
grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));

// Force 2 columns:
grid-template-columns: repeat(2, 1fr);

// Force 3 columns:
grid-template-columns: repeat(3, 1fr);

// Force 4 columns:
grid-template-columns: repeat(4, 1fr);
```

### Hide Certain Recipe Fields

In `displayRecipes()`, comment out fields you don't want:

```javascript
// Don't show calories:
// <span>🔥 ${recipe.calories} cal</span>

// Don't show reviews:
// <div>⭐ ${recipe.rating} (${recipe.reviews} reviews)</div>
```

### Add Search Bar

```javascript
<input type="text" id="searchInput" placeholder="Search recipes..." 
  onkeyup="searchRecipes()" style="width: 100%; padding: 10px; margin-bottom: 15px;">

// JavaScript:
function searchRecipes() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = allRecipes.filter(r => 
    r.name.toLowerCase().includes(query) ||
    r.description.toLowerCase().includes(query)
  );
  displayRecipes(filtered);
}
```

---

## Part 11: Troubleshooting

### Recipes Not Loading

1. Check backend is running: `http://localhost:5000/api/recipes`
2. Check browser console (F12) for errors
3. Restart backend: `npm start`

### Images Not Showing

1. Verify URL is valid (paste in browser)
2. Check CORS: All Unsplash/Pexels images are CORS-safe
3. Use full HTTPS URLs

### Filters Not Working

1. Check filter value matches recipe property
2. Verify recipe data has the field
3. Check spelling in filter function

### Modal Not Closing

```javascript
// Add this to close on ESC key:
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('recipeModal').style.display = 'none';
  }
});
```

---

## Part 12: Quick Recipe Examples

### Easy: 15-20 minutes

```javascript
{
  name: 'Quick Pasta Aglio e Olio',
  difficulty: 'easy',
  prepTime: 5,
  cookTime: 15,
  ingredients: [  // 4-5 simple items
    { name: 'pasta', quantity: 400, unit: 'g' },
    { name: 'garlic', quantity: 4, unit: 'cloves' },
    { name: 'olive oil', quantity: 100, unit: 'ml' }
  ]
}
```

### Medium: 30-45 minutes

```javascript
{
  name: 'Mushroom Risotto',
  difficulty: 'medium',
  prepTime: 15,
  cookTime: 30,
  ingredients: [  // 7-10 items, requires technique
    { name: 'arborio rice', quantity: 300, unit: 'g' },
    { name: 'mushrooms', quantity: 400, unit: 'g' }
    // ... more ingredients
  ]
}
```

### Hard: 60+ minutes

```javascript
{
  name: 'Vegetable Biryani',
  difficulty: 'hard',
  prepTime: 30,
  cookTime: 45,
  ingredients: [  // 10+ items, layering required
    { name: 'basmati rice', quantity: 2, unit: 'cups' },
    { name: 'vegetables', quantity: 500, unit: 'g' }
    // ... many ingredients
  ]
}
```

---

## Part 13: Next Steps

### Add More Features

1. **Favorites System**: Save favorite recipes
2. **Rating System**: Users rate recipes
3. **Comments**: Add user comments
4. **Video Links**: Embed YouTube videos
5. **Nutrition Calculator**: Adjust servings, recalculate nutrition
6. **Shopping List**: Auto-generate from recipe

### Database Storage

- Currently: In-memory (recipes reset on server restart)
- To persist: Use MongoDB, PostgreSQL, or Firebase

### Mobile Optimization

- Current UI is mobile-friendly ✅
- Test on phone: Recipes should display nicely
- Modal works well on small screens

---

## Summary

You now have a complete, customizable recipe system with:

✅ 10 pre-loaded recipes
✅ Beautiful card display
✅ Advanced filtering
✅ Full recipe details modal
✅ Nutrition information
✅ Easy to extend

**To add more recipes**, just follow Part 2 and restart the backend!

Happy cooking! 🍳

