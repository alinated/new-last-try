/**
 * Calorie Database
 * Estimated calories per standard unit for common ingredients
 * Data sourced from USDA FoodData Central
 */

const calorieDatabase = {
  // Vegetables (per item/cup)
  'bell pepper': 30,
  'broccoli': 55, // per cup
  'carrot': 25, // per medium
  'celery': 6, // per stalk
  'cucumber': 16,
  'mushroom': 15, // per cup
  'onion': 45, // per medium
  'red onion': 45,
  'potato': 110, // per medium
  'sweet potato': 103, // per medium
  'spinach': 7, // per cup raw
  'tomato': 22, // per medium
  'zucchini': 19,

  // Proteins
  'egg': 78, // per large egg
  'chickpea': 130, // per 1/2 cup cooked
  'lentil': 115, // per 1/2 cup cooked
  'feta cheese': 150, // per 1/4 cup
  'cheese': 110, // per 1 oz
  'parmesan cheese': 110, // per 1 oz

  // Grains & Carbs
  'pasta': 350, // per 2 oz dry
  'rice': 200, // per 1 cup cooked
  'arborio rice': 350, // per 2 oz dry
  'quinoa': 222, // per 1 cup cooked

  // Oils & Condiments
  'olive oil': 120, // per tbsp
  'oil': 120, // per tbsp
  'butter': 100, // per tbsp
  'soy sauce': 40, // per tbsp
  'basil': 1, // per tbsp fresh

  // Liquids
  'coconut milk': 560, // per can (13.5 oz)
  'broth': 15, // per cup
  'white wine': 120, // per 1/2 cup

  // Other
  'garlic': 4, // per clove
  'ginger': 5, // per tbsp
  'lemon': 17,
  'kalamata olives': 40 // per 1 oz (handful)
};

/**
 * Calculate total calories for a meal
 * @param {Array} ingredients - Array of ingredient objects with name, amount, unit
 * @returns {Object} - { totalCalories, perServing }
 */
function calculateMealCalories(ingredients, servings = 4) {
  let totalCalories = 0;

  ingredients.forEach(ingredient => {
    const normalizedName = ingredient.name.toLowerCase().trim();
    const caloriesPerUnit = calorieDatabase[normalizedName] || 0;
    const amount = ingredient.amount || ingredient.quantity || 1;
    const ingredientCalories = caloriesPerUnit * amount;
    totalCalories += ingredientCalories;
  });

  return {
    totalCalories: Math.round(totalCalories),
    perServing: Math.round(totalCalories / servings),
    servings: servings
  };
}

/**
 * Get nutrient breakdown (simplified estimation)
 */
function getSimplifiedNutrients(ingredients, servings = 4) {
  const nutrients = {
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0
  };

  // Simplified estimation based on ingredient categories
  ingredients.forEach(ingredient => {
    const name = ingredient.name.toLowerCase();
    const amount = ingredient.amount || ingredient.quantity || 1;

    // Proteins
    if (name.includes('egg') || name.includes('chickpea') || name.includes('lentil') || name.includes('cheese')) {
      nutrients.protein += amount * 7; // grams
    }

    // Carbs
    if (name.includes('rice') || name.includes('pasta') || name.includes('potato') || name.includes('quinoa')) {
      nutrients.carbs += amount * 25;
    } else if (name.includes('vegetable') || name.includes('broccoli') || name.includes('spinach') || name.includes('tomato')) {
      nutrients.carbs += amount * 5;
      nutrients.fiber += amount * 2;
    }

    // Fats
    if (name.includes('oil') || name.includes('butter') || name.includes('cheese')) {
      nutrients.fat += amount * 14;
    } else if (name.includes('egg') || name.includes('coconut')) {
      nutrients.fat += amount * 5;
    }
  });

  return {
    protein: Math.round(nutrients.protein / servings),
    carbs: Math.round(nutrients.carbs / servings),
    fat: Math.round(nutrients.fat / servings),
    fiber: Math.round(nutrients.fiber / servings)
  };
}

module.exports = {
  calorieDatabase,
  calculateMealCalories,
  getSimplifiedNutrients
};
