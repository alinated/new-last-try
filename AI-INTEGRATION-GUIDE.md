# AI Integration Guide

## 🤖 Overview

Your Food Waste Zero-Point Planner now includes comprehensive AI integration with multiple endpoints for:

- **Meal Insights** - AI-generated explanations for recipe selections
- **Nutritional Analysis** - Analyze meal nutrition with AI
- **Shopping Advice** - Smart shopping recommendations
- **Dietary Alternatives** - Suggest dietary modifications

---

## 🚀 Quick Start (Without External AI)

The app works **out of the box** with built-in AI:
1. No API key needed
2. Uses heuristic optimization + fallback insights
3. All features available locally

```bash
npm start  # Backend
npm run dev  # Frontend
```

---

## 🔐 Add OpenAI/Claude API (Enhanced Features)

### Step 1: Get API Key

**Option A: OpenAI (GPT-4/3.5)**
1. Visit [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Sign up or login
3. Create new API key
4. Copy the key

**Option B: Claude (Anthropic)**
1. Visit [console.anthropic.com](https://console.anthropic.com)
2. Sign up or login
3. Create new API key
4. Copy the key

### Step 2: Configure Environment

Create a `.env` file in the `backend/` directory:

```bash
# For OpenAI
OPENAI_API_KEY=sk-your-key-here
AI_PROVIDER=openai
AI_MODEL=gpt-3.5-turbo
PORT=5000
```

Or for Claude:

```bash
# For Claude (coming soon)
CLAUDE_API_KEY=sk-ant-your-key-here
AI_PROVIDER=claude
AI_MODEL=claude-3-sonnet-20240229
PORT=5000
```

### Step 3: Install Dependencies

```bash
cd backend
npm install openai
npm start
```

---

## 📡 API Endpoints

### 1. Generate Meal Plan
```
POST /api/generate-meal-plan
```
Generate optimized 2-day meal plan based on ingredients.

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
  "impact": { ... },
  "shoppingList": [ ... ]
}
```

---

### 2. Get Meal Insight (AI)
```
POST /api/ai/meal-insight
```
Generate AI explanation for why a meal was recommended.

**Request:**
```json
{
  "mealName": "Pasta Primavera",
  "ingredients": ["pasta", "tomato", "spinach"],
  "expiringItems": ["tomato", "spinach"],
  "pantryItems": ["pasta", "olive oil"]
}
```

**Response:**
```json
{
  "success": true,
  "mealName": "Pasta Primavera",
  "insight": "Perfect for fresh vegetables before they spoil. The simple olive oil base highlights seasonal produce..."
}
```

---

### 3. Nutrition Analysis (AI)
```
POST /api/ai/nutrition
```
Analyze nutritional content of a meal.

**Request:**
```json
{
  "mealName": "Vegetable Curry",
  "ingredients": ["chickpeas", "spinach", "tomato", "coconut milk"]
}
```

**Response:**
```json
{
  "success": true,
  "nutrition": {
    "summary": "Rich in plant-based protein and iron",
    "highlights": ["High in fiber", "Great source of vitamins"]
  }
}
```

---

### 4. Shopping Advice (AI)
```
POST /api/ai/shopping-advice
```
Get smart recommendations for shopping list.

**Request:**
```json
{
  "shoppingList": [
    { "name": "Tomato" },
    { "name": "Spinach" }
  ],
  "budget": 50
}
```

**Response:**
```json
{
  "success": true,
  "advice": "Buy seasonal vegetables for best value...",
  "itemCount": 2
}
```

---

### 5. Dietary Alternative (AI)
```
POST /api/ai/dietary-alternative
```
Suggest how to adapt a meal for dietary restrictions.

**Request:**
```json
{
  "mealName": "Pasta Primavera",
  "dietaryRestrictions": "vegan, gluten-free"
}
```

**Response:**
```json
{
  "success": true,
  "suggestion": "Use gluten-free pasta and nutritional yeast instead of parmesan..."
}
```

---

## 💡 Examples

### Generate Complete Meal Plan with AI Insights

```javascript
// Frontend
async function generatePlanWithAI() {
  // 1. Generate base plan
  const plan = await fetch('/api/generate-meal-plan', {
    method: 'POST',
    body: JSON.stringify({
      priorityIngredients: ['tomato', 'spinach'],
      pantryStock: ['rice', 'olive oil']
    })
  });

  // 2. Enhance with AI for each meal
  const meals = plan.mealPlan.day1.meals;
  for (let meal of meals) {
    const insight = await fetch('/api/ai/meal-insight', {
      method: 'POST',
      body: JSON.stringify({
        mealName: meal.name,
        ingredients: meal.ingredients.map(i => i.name),
        expiringItems: ['tomato', 'spinach'],
        pantryItems: ['rice', 'olive oil']
      })
    });
    meal.aiExplanation = (await insight.json()).insight;
  }

  return plan;
}
```

---

## ⚙️ Configuration Options

### Environment Variables

```bash
# AI Provider
AI_PROVIDER=openai|claude|local

# Model Selection
AI_MODEL=gpt-4|gpt-3.5-turbo|claude-3-sonnet|claude-3-opus

# API Keys
OPENAI_API_KEY=sk-...
CLAUDE_API_KEY=sk-ant-...

# Server
PORT=5000
NODE_ENV=development|production
```

---

## 🔒 Security Best Practices

1. **Never commit `.env` file**
   ```bash
   # Add to .gitignore
   echo ".env" >> .gitignore
   ```

2. **Rotate API keys regularly**
   - Delete old keys
   - Create new ones
   - Update `.env`

3. **Use different keys per environment**
   - Development: Low-quota key
   - Production: High-quota key

4. **Monitor API usage**
   - Check OpenAI/Claude dashboard
   - Set usage alerts/limits

---

## 📊 Monitoring & Logs

### Check Backend Status
```bash
curl http://localhost:5000/api/health
```

### View Logs
```bash
# When running with npm start
npm start  # Logs appear in console

# Or use nodemon for development
npm run dev
```

---

## 🐛 Troubleshooting

### "Module not found: openai"
```bash
cd backend
npm install openai
```

### "OPENAI_API_KEY not set"
```bash
# Check .env file exists
ls -la backend/.env

# Verify key is there
cat backend/.env | grep OPENAI
```

### "API rate limit exceeded"
- Wait a few minutes
- Check API quota at provider dashboard
- Consider upgrade plan

### "Invalid API key"
- Verify key in `.env`
- Check key isn't revoked
- Generate new key if needed

---

## 📈 Cost Estimation

### OpenAI Pricing (as of Jan 2026)

- **GPT-3.5 Turbo**: $0.50 per 1M tokens
- **GPT-4**: $3 per 1M input, $6 per 1M output
- **Free tier**: $18 credit for 3 months

### Monthly Estimates

- 100 meal plans with AI insights: ~$0.50
- 1000 meal plans: ~$5.00
- Full enterprise: Custom pricing

---

## 🎯 Next Steps

1. ✅ Integrate local AI (already done)
2. 🔄 Add OpenAI key for enhanced insights
3. 📊 Monitor API usage and costs
4. 🚀 Deploy to production with API key in environment variables
5. 📈 Scale up as needed

---

## 📚 Resources

- [OpenAI API Docs](https://platform.openai.com/docs)
- [Claude API Docs](https://docs.anthropic.com)
- [Node.js OpenAI Library](https://github.com/openai/node-sdk)
- [Environment Variables Guide](https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs)

---

## 🆘 Support

If you encounter issues:

1. Check the logs in console
2. Verify `.env` configuration
3. Test API endpoints with curl
4. Check rate limits on API dashboard
5. Review API documentation

---

**Happy meal planning! 🍽️**
