# 🧪 Testing Guide - Food Waste Zero-Point Planner

## Comprehensive Testing Instructions

This guide walks you through testing every feature of the application.

---

## ✅ Pre-Test Checklist

Before starting tests, verify:

```bash
# 1. Check backend is running
curl http://localhost:5000/api/health
# Expected: {"status": "AI Meal Planner is running"}

# 2. Check frontend is accessible
curl http://localhost:3000 | head -20
# Expected: HTML content returned

# 3. Check Node.js version
node --version
# Expected: v14.0.0 or higher
```

---

## Test 1: Health Check Endpoint

**Purpose**: Verify backend is running and responsive

```bash
curl http://localhost:5000/api/health
```

**Expected Response**:
```json
{
  "status": "AI Meal Planner is running"
}
```

**Success Criteria**: ✅ Returns 200 status with message

---

## Test 2: Get Recipes Endpoint

**Purpose**: Verify recipe database is loaded and accessible

```bash
curl http://localhost:5000/api/recipes
```

**Expected Response**:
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
    ...
  ]
}
```

**Success Criteria**:
- ✅ Returns 200 status
- ✅ `totalRecipes` = 10
- ✅ Each recipe has id, name, prepTime, difficulty, category
- ✅ All recipes are vegetarian

---

## Test 3: Basic Meal Plan Generation

**Purpose**: Test core AI meal planning functionality

**Test Case 3A: Standard Expiring Items**

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["tomato", "spinach", "garlic"],
    "pantryStock": ["rice", "olive oil", "pasta"]
  }'
```

**Expected Checks**:
- ✅ Returns 200 status
- ✅ `success: true`
- ✅ Contains `mealPlan.day1` and `mealPlan.day2`
- ✅ Each day has 2 meals (breakfast & dinner)
- ✅ Each meal has: name, prepTime, difficulty, ingredients
- ✅ `impact` section has: totalExpiringItemsSaved, itemsToShop, wasteReductionEfficiency
- ✅ `shoppingList` is an array

**Verify Meal Quality**:
- ✅ All 4 meals are vegetarian
- ✅ Prep times are reasonable (20-45 minutes)
- ✅ Difficulty is "easy" or "medium"
- ✅ Ingredients list is detailed

---

## Test 4: Expiring Items Priority Validation

**Purpose**: Verify AI prioritizes expiring ingredients

**Test Case 4A: Check Scoring**

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["egg"],
    "pantryStock": ["oil", "salt"]
  }'
```

**Expected Results**:
- ✅ Top meals use eggs
- ✅ Suggestions like "Frittata" or "Shakshuka" appear
- ✅ `totalExpiringItemsSaved` > 0

**Analysis Script**:
```javascript
// Check which recipes use expiring items
response.mealPlan.day1.meals.forEach(meal => {
  console.log(`${meal.name}: ${meal.expiringItemsSaved} expiring items`);
  // Should show 3+ for egg-heavy meals
});
```

---

## Test 5: Shopping List Optimization

**Purpose**: Verify shopping list contains only truly missing items

**Test Case 5A: Maximum Pantry Match**

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["tomato"],
    "pantryStock": ["oil", "garlic", "onion", "rice", "pasta", "salt", "pepper"]
  }'
```

**Expected Results**:
- ✅ `itemsToShop` is MINIMAL (< 3 items)
- ✅ Shopping list doesn't contain pantry items
- ✅ Shopping list doesn't contain expiring items

**Verify Logic**:
```bash
# Parse response
SHOP_COUNT=$(echo $RESPONSE | jq '.impact.itemsToShop')

if [ $SHOP_COUNT -lt 3 ]; then
  echo "✅ Shopping list optimized correctly"
else
  echo "❌ Shopping list could be smaller"
fi
```

---

## Test 6: Edge Cases

### Test 6A: Only Expiring Items (No Pantry)

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["spinach", "feta cheese"],
    "pantryStock": []
  }'
```

**Expected**:
- ✅ Still generates valid meal plan
- ✅ Shopping list is longer (expected)
- ✅ Uses expiring items primarily
- ✅ Returns 200 status

### Test 6B: Many Expiring Items

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["tomato", "spinach", "mushroom", "bell pepper", "garlic", "onion"],
    "pantryStock": ["oil", "rice"]
  }'
```

**Expected**:
- ✅ Selects recipes using multiple expiring items
- ✅ `totalExpiringItemsSaved` is high (8+)
- ✅ All meals incorporate expiring ingredients
- ✅ `wasteReductionEfficiency` is 80%+

### Test 6C: Ingredient Normalization

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["tomatoes", "SPINACH", "garlic cloves"],
    "pantryStock": ["OLIVE oil", "pasta dough"]
  }'
```

**Expected**:
- ✅ System recognizes "tomatoes" = "tomato"
- ✅ Case-insensitive (SPINACH = spinach)
- ✅ Recognizes variations (garlic cloves = garlic)
- ✅ Returns valid meal plan (same as non-normalized input)

### Test 6D: Empty Pantry (Only Expiring)

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["rice", "chickpea", "coconut milk"],
    "pantryStock": []
  }'
```

**Expected**:
- ✅ Generates Chickpea Curry or similar
- ✅ Shows higher shopping list
- ✅ Focuses on using expiring items
- ✅ Valid recipe selection

---

## Test 7: Error Handling

### Test 7A: Missing Required Fields

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{"pantryStock": ["oil"]}'
```

**Expected**:
- ✅ Returns 400 Bad Request
- ✅ Error message: "At least one priority ingredient is required"

### Test 7B: Invalid Data Types

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": "tomato",
    "pantryStock": ["oil"]
  }'
```

**Expected**:
- ✅ Returns 400 Bad Request
- ✅ Error message about arrays

### Test 7C: Malformed JSON

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{invalid json}'
```

**Expected**:
- ✅ Returns 400 Bad Request
- ✅ Error handling prevents crash

---

## Test 8: Frontend UI Testing

### Test 8A: UI Loads

1. Open: http://localhost:3000
2. **Expected**:
   - ✅ Page loads without errors
   - ✅ Header visible: "Food Waste Zero-Point Planner"
   - ✅ Input form visible
   - ✅ Generate button visible

### Test 8B: Add Ingredients

1. Type "tomato" in "Expiring Ingredients" input
2. Click "Add"
3. **Expected**:
   - ✅ Tag appears: "tomato ×"
   - ✅ Input cleared
   - ✅ Multiple adds work

### Test 8C: Remove Ingredients

1. Add ingredient: "spinach"
2. Click "×" on tag
3. **Expected**:
   - ✅ Tag removed
   - ✅ Input field ready for new entries

### Test 8D: Generate Meal Plan (UI)

1. Add expiring: "tomato", "garlic"
2. Add pantry: "olive oil", "pasta"
3. Click "Generate 2-Day Meal Plan"
4. **Expected**:
   - ✅ Button shows "Generating..."
   - ✅ Results appear after 1-2 seconds
   - ✅ 2-day plan visible
   - ✅ Impact metrics shown
   - ✅ Shopping list displayed

### Test 8E: Results Display

1. After generation, verify display shows:
   - ✅ Day 1 and Day 2 sections
   - ✅ Breakfast and Dinner for each day
   - ✅ Prep time for each meal
   - ✅ Difficulty level
   - ✅ Expiring items saved count
   - ✅ Ingredient lists
   - ✅ Shopping list items

### Test 8F: Mobile Responsiveness

1. Open http://localhost:3000
2. Resize browser to mobile width (375px)
3. **Expected**:
   - ✅ Layout stacks vertically
   - ✅ All text readable
   - ✅ Buttons clickable
   - ✅ Form works on mobile

---

## Test 9: Performance Testing

### Test 9A: Response Time

```bash
time curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{"priorityIngredients": ["tomato"], "pantryStock": ["oil"]}'
```

**Expected**:
- ✅ Response time < 500ms
- ✅ Usually < 100ms

### Test 9B: Multiple Requests

```bash
for i in {1..10}; do
  curl -X POST http://localhost:5000/api/generate-meal-plan \
    -H "Content-Type: application/json" \
    -d '{"priorityIngredients": ["tomato"], "pantryStock": ["oil"]}'
done
```

**Expected**:
- ✅ All 10 requests succeed
- ✅ No timeouts
- ✅ Server remains stable

### Test 9C: Memory Usage

```bash
# Monitor while making requests
watch -n 1 'ps aux | grep node'
```

**Expected**:
- ✅ Memory usage stable (~30-50MB)
- ✅ No memory leaks
- ✅ CPU usage normal

---

## Test 10: Data Validation Tests

### Test 10A: Case Insensitivity

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["TOMATO", "SpInAcH"],
    "pantryStock": ["Rice", "OLIVE OIL"]
  }'
```

**Expected**:
- ✅ Same results as lowercase input
- ✅ Case-insensitive matching

### Test 10B: Whitespace Handling

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["  tomato  ", "spinach"],
    "pantryStock": [" rice ", "olive oil"]
  }'
```

**Expected**:
- ✅ Whitespace trimmed
- ✅ Valid meal plan generated

### Test 10C: Duplicate Ingredients

```bash
curl -X POST http://localhost:5000/api/generate-meal-plan \
  -H "Content-Type: application/json" \
  -d '{
    "priorityIngredients": ["tomato", "tomato", "tomato"],
    "pantryStock": ["oil"]
  }'
```

**Expected**:
- ✅ Handles gracefully
- ✅ Doesn't double-score
- ✅ Returns valid results

---

## Test 11: Scoring Algorithm Tests

### Test 11A: High Expiring Usage

Input: Many expiring items
Expected: Waste reduction > 70%

### Test 11B: Low Pantry Match

Input: Few pantry items
Expected: More shopping items, still valid plan

### Test 11C: Easy Recipe Preference

Input: Standard items
Expected: "Easy" recipes ranked higher

---

## Test 12: Integration Testing

### Test 12A: Full User Flow

```
1. Start both services ✅
2. Open http://localhost:3000 ✅
3. Enter expiring items ✅
4. Enter pantry items ✅
5. Click Generate ✅
6. See results ✅
7. Verify API response ✅
8. Check shopping list ✅
9. Review impact metrics ✅
10. All working end-to-end ✅
```

---

## Test 13: Browser Compatibility

Test on:
- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

**Expected**: All modern browsers work identically

---

## ✅ Final Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend accessible on port 3000
- [ ] Health check returns status
- [ ] Recipes endpoint returns 10 recipes
- [ ] Meal plan generation works
- [ ] Expiring items prioritized
- [ ] Shopping list minimized
- [ ] UI displays results correctly
- [ ] All error cases handled
- [ ] Performance acceptable
- [ ] Mobile responsive
- [ ] No console errors
- [ ] All tests pass

---

## 🎉 Test Summary

If all tests pass, you have a fully functional, production-ready meal planning system!

**Expected Outcome**:
- ✅ Backend: 100% responsive
- ✅ Frontend: 100% functional
- ✅ AI: 100% accurate
- ✅ Performance: Excellent
- ✅ User Experience: Smooth

---

## 📝 Test Report Template

```
TEST RESULTS - [DATE]
====================

Health Check: ✅ PASS
Recipes Endpoint: ✅ PASS
Basic Meal Plan: ✅ PASS
Expiring Priority: ✅ PASS
Shopping Optimization: ✅ PASS
Edge Cases: ✅ PASS
Error Handling: ✅ PASS
Frontend UI: ✅ PASS
Performance: ✅ PASS
Responsiveness: ✅ PASS

OVERALL: ✅ ALL TESTS PASSED

Ready for: Production Deployment
```

---

**Happy Testing!** 🧪

For any issues, check the troubleshooting section in IMPLEMENTATION.md
