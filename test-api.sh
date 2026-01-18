#!/bin/bash
# Test script for Food Waste Zero-Point Planner API

BASE_URL="http://localhost:5000/api"

echo "========================================="
echo "🧪 Food Waste Planner API Tests"
echo "========================================="
echo ""

# Test 1: Health Check
echo "1️⃣  Testing Health Check..."
curl -s "$BASE_URL/health" | jq '.' || echo "Health check failed"
echo ""
echo ""

# Test 2: Get Recipes
echo "2️⃣  Fetching Available Recipes..."
curl -s "$BASE_URL/recipes" | jq '.recipes[] | {id, name, prepTime, difficulty}' | head -20
echo ""
echo ""

# Test 3: Generate Meal Plan - Test 1
echo "3️⃣  Generating Meal Plan (Test Case 1: Tomato, Spinach, Garlic)"
TEST1=$(cat <<EOF
{
  "priorityIngredients": ["tomato", "spinach", "garlic"],
  "pantryStock": ["rice", "olive oil", "pasta"]
}
EOF
)

curl -s -X POST "$BASE_URL/generate-meal-plan" \
  -H "Content-Type: application/json" \
  -d "$TEST1" | jq '{success, impact, shoppingList}'
echo ""
echo ""

# Test 4: Generate Meal Plan - Test 2
echo "4️⃣  Generating Meal Plan (Test Case 2: Bell Pepper, Mushroom, Onion)"
TEST2=$(cat <<EOF
{
  "priorityIngredients": ["bell pepper", "mushroom", "onion"],
  "pantryStock": ["broccoli", "oil", "rice"]
}
EOF
)

curl -s -X POST "$BASE_URL/generate-meal-plan" \
  -H "Content-Type: application/json" \
  -d "$TEST2" | jq '{success, impact, shoppingList}'
echo ""
echo ""

# Test 5: Generate Meal Plan - Test 3 (Minimal inputs)
echo "5️⃣  Generating Meal Plan (Test Case 3: Only Expiring Items)"
TEST3=$(cat <<EOF
{
  "priorityIngredients": ["egg", "cheese"],
  "pantryStock": []
}
EOF
)

curl -s -X POST "$BASE_URL/generate-meal-plan" \
  -H "Content-Type: application/json" \
  -d "$TEST3" | jq '{success, impact, shoppingList}'
echo ""
echo ""

echo "✅ All tests completed!"
