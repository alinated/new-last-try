const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const MealPlannerAI = require('./mealPlannerAI');
const AIIntegration = require('./aiIntegration');
const VisionAPI = require('./visionAPI');
const { calculateMealCalories, getSimplifiedNutrients } = require('./calorieDatabase');
const recipes = require('./recipeDatabase');

const app = express();
const mealPlanner = new MealPlannerAI();
const aiEngine = new AIIntegration();
const visionAPI = new VisionAPI();

// Configure multer for image uploads
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname));
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'AI Meal Planner is running' });
});

/**
 * POST /api/generate-meal-plan
 * Generate optimal 2-day meal plan based on user inputs
 * 
 * Request body:
 * {
 *   "priorityIngredients": ["tomato", "spinach", "garlic"],
 *   "pantryStock": ["rice", "olive oil", "pasta"]
 * }
 */
app.post('/api/generate-meal-plan', (req, res) => {
  try {
    const { priorityIngredients = [], pantryStock = [] } = req.body;

    // Validate inputs
    if (!Array.isArray(priorityIngredients) || !Array.isArray(pantryStock)) {
      return res.status(400).json({
        error: 'priorityIngredients and pantryStock must be arrays'
      });
    }

    if (priorityIngredients.length === 0) {
      return res.status(400).json({
        error: 'At least one priority ingredient is required'
      });
    }

    // Generate meal plan
    const mealPlan = mealPlanner.generateMealPlan(priorityIngredients, pantryStock);

    // Helper function to add calories to meal
    const enhanceMealWithCalories = (meal) => {
      const servings = 4; // Default servings
      const calorieInfo = calculateMealCalories(meal.ingredients, servings);
      const nutrients = getSimplifiedNutrients(meal.ingredients, servings);
      return {
        ...meal,
        calories: calorieInfo,
        nutrition: nutrients
      };
    };

    // Format response
    const response = {
      success: true,
      mealPlan: {
        day1: {
          date: new Date().toISOString().split('T')[0],
          meals: [
            {
              type: 'Breakfast',
              name: mealPlan.dayOneMeal.breakfast.name,
              prepTime: mealPlan.dayOneMeal.breakfast.prepTime,
              difficulty: mealPlan.dayOneMeal.breakfast.difficulty,
              expiringItemsSaved: mealPlan.dayOneMeal.breakfast.score.expiringUsed,
              ingredients: mealPlan.dayOneMeal.breakfast.ingredients,
              ...(() => {
                const cals = calculateMealCalories(mealPlan.dayOneMeal.breakfast.ingredients, 4);
                const nuts = getSimplifiedNutrients(mealPlan.dayOneMeal.breakfast.ingredients, 4);
                return { calories: cals, nutrition: nuts };
              })()
            },
            {
              type: 'Dinner',
              name: mealPlan.dayOneMeal.dinner.name,
              prepTime: mealPlan.dayOneMeal.dinner.prepTime,
              difficulty: mealPlan.dayOneMeal.dinner.difficulty,
              expiringItemsSaved: mealPlan.dayOneMeal.dinner.score.expiringUsed,
              ingredients: mealPlan.dayOneMeal.dinner.ingredients,
              ...(() => {
                const cals = calculateMealCalories(mealPlan.dayOneMeal.dinner.ingredients, 4);
                const nuts = getSimplifiedNutrients(mealPlan.dayOneMeal.dinner.ingredients, 4);
                return { calories: cals, nutrition: nuts };
              })()
            }
          ]
        },
        day2: {
          date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
          meals: [
            {
              type: 'Breakfast',
              name: mealPlan.dayTwoMeal.breakfast.name,
              prepTime: mealPlan.dayTwoMeal.breakfast.prepTime,
              difficulty: mealPlan.dayTwoMeal.breakfast.difficulty,
              expiringItemsSaved: mealPlan.dayTwoMeal.breakfast.score.expiringUsed,
              ingredients: mealPlan.dayTwoMeal.breakfast.ingredients,
              ...(() => {
                const cals = calculateMealCalories(mealPlan.dayTwoMeal.breakfast.ingredients, 4);
                const nuts = getSimplifiedNutrients(mealPlan.dayTwoMeal.breakfast.ingredients, 4);
                return { calories: cals, nutrition: nuts };
              })()
            },
            {
              type: 'Dinner',
              name: mealPlan.dayTwoMeal.dinner.name,
              prepTime: mealPlan.dayTwoMeal.dinner.prepTime,
              difficulty: mealPlan.dayTwoMeal.dinner.difficulty,
              expiringItemsSaved: mealPlan.dayTwoMeal.dinner.score.expiringUsed,
              ingredients: mealPlan.dayTwoMeal.dinner.ingredients,
              ...(() => {
                const cals = calculateMealCalories(mealPlan.dayTwoMeal.dinner.ingredients, 4);
                const nuts = getSimplifiedNutrients(mealPlan.dayTwoMeal.dinner.ingredients, 4);
                return { calories: cals, nutrition: nuts };
              })()
            }
          ]
        }
      },
      impact: {
        totalExpiringItemsSaved: mealPlan.summary.totalExpiringItemsUsed,
        itemsToShop: mealPlan.shoppingList.length,
        wasteReductionEfficiency: `${Math.round(mealPlan.summary.wasteReductionScore)}%`
      },
      shoppingList: mealPlan.shoppingList,
      metadata: {
        generatedAt: new Date().toISOString(),
        priorityIngredientsProcessed: priorityIngredients.length,
        pantryItemsConsidered: pantryStock.length
      }
    };

    res.json(response);
  } catch (error) {
    console.error('Error generating meal plan:', error);
    res.status(500).json({
      error: 'Failed to generate meal plan',
      details: error.message
    });
  }
});

/**
 * GET /api/recipes
 * Get all available recipes (for testing/reference)
 */
app.get('/api/recipes', (req, res) => {
  const recipes = require('./recipeDatabase');
  res.json({
    success: true,
    totalRecipes: recipes.length,
    recipes: recipes.map(r => ({
      id: r.id,
      name: r.name,
      prepTime: r.prepTime,
      difficulty: r.difficulty,
      category: r.category
    }))
  });
});

/**
 * POST /api/ai/meal-insight
 * Generate AI-powered insight for a specific meal
 */
app.post('/api/ai/meal-insight', async (req, res) => {
  try {
    const { mealName, ingredients = [], expiringItems = [], pantryItems = [] } = req.body;

    if (!mealName) {
      return res.status(400).json({ error: 'mealName is required' });
    }

    const insight = await aiEngine.generateMealInsight(
      mealName,
      ingredients,
      expiringItems,
      pantryItems
    );

    res.json({
      success: true,
      mealName,
      insight
    });
  } catch (error) {
    console.error('AI Meal Insight Error:', error);
    res.status(500).json({
      error: 'Failed to generate meal insight',
      details: error.message
    });
  }
});

/**
 * POST /api/calories
 * Calculate calories and nutrients for a meal
 */
app.post('/api/calories', (req, res) => {
  try {
    const { ingredients = [], servings = 4 } = req.body;

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ error: 'ingredients array is required' });
    }

    const calorieInfo = calculateMealCalories(ingredients, servings);
    const nutrients = getSimplifiedNutrients(ingredients, servings);

    res.json({
      success: true,
      servings,
      calories: calorieInfo,
      nutrition: nutrients,
      breakdown: {
        totalCalories: calorieInfo.totalCalories,
        caloriesPerServing: calorieInfo.perServing,
        protein: `${nutrients.protein}g`,
        carbs: `${nutrients.carbs}g`,
        fat: `${nutrients.fat}g`,
        fiber: `${nutrients.fiber}g`
      }
    });
  } catch (error) {
    console.error('Calorie Calculation Error:', error);
    res.status(500).json({
      error: 'Failed to calculate calories',
      details: error.message
    });
  }
});

/**
 * POST /api/ai/nutrition
 * Generate nutritional analysis for a meal
 */
app.post('/api/ai/nutrition', async (req, res) => {
  try {
    const { mealName, ingredients = [] } = req.body;

    if (!mealName) {
      return res.status(400).json({ error: 'mealName is required' });
    }

    const analysis = await aiEngine.analyzeNutrition(mealName, ingredients);

    res.json({
      success: true,
      mealName,
      nutrition: analysis
    });
  } catch (error) {
    console.error('AI Nutrition Analysis Error:', error);
    res.status(500).json({
      error: 'Failed to analyze nutrition',
      details: error.message
    });
  }
});

/**
 * POST /api/ai/shopping-advice
 * Generate shopping recommendations with AI
 */
app.post('/api/ai/shopping-advice', async (req, res) => {
  try {
    const { shoppingList = [], budget = null } = req.body;

    const advice = await aiEngine.generateShoppingAdvice(shoppingList, budget);

    res.json({
      success: true,
      advice,
      itemCount: shoppingList.length
    });
  } catch (error) {
    console.error('AI Shopping Advice Error:', error);
    res.status(500).json({
      error: 'Failed to generate shopping advice',
      details: error.message
    });
  }
});

/**
 * POST /api/ai/dietary-alternative
 * Suggest dietary alternatives for meals
 */
app.post('/api/ai/dietary-alternative', async (req, res) => {
  try {
    const { mealName, dietaryRestrictions } = req.body;

    if (!mealName || !dietaryRestrictions) {
      return res.status(400).json({ error: 'mealName and dietaryRestrictions are required' });
    }

    const alternative = await aiEngine.suggestDietaryAlternatives(mealName, dietaryRestrictions);

    res.json({
      success: true,
      mealName,
      dietaryRestrictions,
      suggestion: alternative
    });
  } catch (error) {
    console.error('AI Dietary Alternative Error:', error);
    res.status(500).json({
      error: 'Failed to generate dietary alternative',
      details: error.message
    });
  }
});

/**
 * POST /api/vision/scan
 * Analyze food image and detect ingredients with freshness estimation
 */
app.post('/api/vision/scan', upload.single('image'), async (req, res) => {
  try {
    // Validate file upload
    if (!req.file) {
      console.error('❌ No file uploaded');
      return res.status(400).json({
        error: 'No image file provided',
        details: 'Please upload an image file'
      });
    }

    const imagePath = req.file.path;
    console.log(`📸 Analyzing image: ${imagePath}`);
    console.log(`📏 File size: ${req.file.size} bytes`);
    console.log(`📄 MIME type: ${req.file.mimetype}`);

    // Verify file exists
    if (!fs.existsSync(imagePath)) {
      console.error(`❌ File not found: ${imagePath}`);
      return res.status(400).json({
        error: 'File upload failed',
        details: 'Uploaded file not found'
      });
    }

    // Analyze image using Vision API
    const detectedItems = await visionAPI.analyzeFoodImage(imagePath);
    console.log(`✅ Detected ${detectedItems.length} items:`, detectedItems);

    // Delete uploaded file after analysis
    try {
      fs.unlinkSync(imagePath);
      console.log(`🗑️  Cleaned up uploaded file`);
    } catch (err) {
      console.warn('⚠️  Could not delete uploaded file:', err.message);
    }

    // Return detected items
    res.json({
      success: true,
      items_detected: detectedItems.length,
      items: detectedItems,
      message: `Successfully detected ${detectedItems.length} food items`
    });

  } catch (error) {
    console.error('❌ Vision Analysis Error:', error);
    res.status(500).json({
      error: 'Failed to analyze image',
      details: error.message || 'An error occurred during image analysis'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: err.message
  });
});

// Start server
const PORT = process.env.PORT || 5000;
/**
 * GET /api/recipes
 * Get all recipes with optional filtering
 */
app.get('/api/recipes', (req, res) => {
  try {
    const { cuisine, difficulty, maxTime } = req.query;

    let filtered = recipes;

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

/**
 * GET /api/recipes/:id
 * Get single recipe with full details
 */
app.get('/api/recipes/:id', (req, res) => {
  try {
    const recipe = recipes.find(r => r.id === parseInt(req.params.id));

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    res.json({
      success: true,
      recipe: recipe
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/ngos
 * Get nearby NGOs with optional filtering/sorting logic (mocked for now)
 */
app.get('/api/ngos', (req, res) => {
  try {
    const ngos = require('./ngoDatabase');
    res.json({
      success: true,
      total: ngos.length,
      ngos: ngos
    });
  } catch (error) {
    console.error('Error fetching NGOs:', error);
    res.status(500).json({ error: 'Failed to fetch NGOs' });
  }
});

app.listen(PORT, () => {
  console.log(`🍽️  Food Waste Zero-Point Planner AI Engine running on http://localhost:${PORT}`);
  console.log(`📊 API Health: http://localhost:${PORT}/api/health`);
  console.log(`🎯 Generate Meal Plan: POST http://localhost:${PORT}/api/generate-meal-plan`);
  console.log(`🤖 AI Meal Insight: POST http://localhost:${PORT}/api/ai/meal-insight`);
  console.log(`📈 AI Nutrition: POST http://localhost:${PORT}/api/ai/nutrition`);
  console.log(`🛒 AI Shopping Advice: POST http://localhost:${PORT}/api/ai/shopping-advice`);
  console.log(`🌱 AI Dietary Alternative: POST http://localhost:${PORT}/api/ai/dietary-alternative`);
  console.log(`📸 Vision Scan: POST http://localhost:${PORT}/api/vision/scan`);
  console.log(`📖 Recipes: GET http://localhost:${PORT}/api/recipes`);
  console.log(`📖 Recipe Detail: GET http://localhost:${PORT}/api/recipes/:id`);
  console.log('');
  console.log('📝 To use advanced AI features:');
  console.log('   1. Create .env file with: OPENAI_API_KEY=your_key');
  console.log('   2. Get key from: https://platform.openai.com/api-keys');
});
