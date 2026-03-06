// ==================== DATA ====================
// Mock data simulating a database of meals
const meals = [
    { id: 1, name: "Quinoa Buddha Bowl", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 450, protein: 18, carbs: 65, fats: 12, time: "25 min", type: "lunch", diet: ["Vegan", "Gluten-Free"], tags: ["Vegan", "High Protein"], allergens: ["Tree Nuts"], ingredients: ["1 cup Quinoa", "1 Avocado", "1 cup Chickpeas", "2 cups Spinach", "Lemon Tahini Dressing"], steps: ["Cook quinoa.", "Assemble bowl."] },
    { id: 2, name: "Avocado Toast", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 320, protein: 10, carbs: 30, fats: 20, time: "10 min", type: "breakfast", diet: ["Vegetarian"], tags: ["Vegetarian", "Quick"], allergens: ["Gluten"], ingredients: ["Bread", "Avocado"], steps: ["Toast bread.", "Spread avo."] },
    { id: 3, name: "Grilled Salmon", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 520, protein: 40, carbs: 10, fats: 35, time: "30 min", type: "dinner", diet: ["Keto", "High Protein"], tags: ["Keto"], allergens: ["Fish"], ingredients: ["Salmon", "Lemon"], steps: ["Grill salmon."] },
    { id: 4, name: "Green Smoothie", image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 250, protein: 8, carbs: 45, fats: 5, time: "5 min", type: "smoothies", diet: ["Vegan"], tags: ["Vegan"], allergens: [], ingredients: ["Spinach", "Banana"], steps: ["Blend."] },
    { id: 5, name: "Chicken Salad", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 380, protein: 35, carbs: 20, fats: 18, time: "15 min", type: "lunch", diet: ["High Protein"], tags: ["High Protein"], allergens: ["Tree Nuts"], ingredients: ["Chicken", "Greens"], steps: ["Toss."] },
    { id: 6, name: "Sweet Potato Tacos", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 410, protein: 12, carbs: 60, fats: 15, time: "35 min", type: "dinner", diet: ["Vegan"], tags: ["Vegan"], allergens: ["Gluten"], ingredients: ["Tortillas", "Sweet Potato"], steps: ["Assemble."] },
    { id: 7, name: "Oatmeal Pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 350, protein: 12, carbs: 55, fats: 10, time: "20 min", type: "breakfast", diet: ["Vegetarian"], tags: ["Vegetarian"], allergens: ["Eggs"], ingredients: ["Oats", "Banana"], steps: ["Cook on griddle."] },
    { id: 8, name: "Beef Stir Fry", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", calories: 480, protein: 30, carbs: 40, fats: 22, time: "25 min", type: "dinner", diet: ["Gluten-Free"], tags: ["Quick"], allergens: ["Soy"], ingredients: ["Beef", "Veggies"], steps: ["Stir fry."] }
];

const categories = [
    { name: "Breakfast", image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", type: "breakfast", cal: "300-500 kcal" },
    { name: "Lunch", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", type: "lunch", cal: "400-600 kcal" },
    { name: "Dinner", image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", type: "dinner", cal: "500-700 kcal" },
    { name: "Smoothies", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", type: "smoothies", cal: "200-400 kcal" }
];

const ingredientsList = [
    { name: "Chicken Breast (100g)", calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { name: "Brown Rice (1 cup)", calories: 216, protein: 5, carbs: 45, fats: 1.8 },
    { name: "Broccoli (100g)", calories: 55, protein: 3.7, carbs: 11, fats: 0.6 },
    { name: "Salmon (100g)", calories: 208, protein: 20, carbs: 0, fats: 13 },
    { name: "Sweet Potato (100g)", calories: 86, protein: 1.6, carbs: 20, fats: 0.1 },
    { name: "Avocado (medium)", calories: 234, protein: 2.9, carbs: 12, fats: 21 },
    { name: "Egg (large)", calories: 72, protein: 6, carbs: 0.4, fats: 5 },
    { name: "Olive Oil (1 tbsp)", calories: 119, protein: 0, carbs: 0, fats: 13.5 },
    { name: "Almonds (1 oz)", calories: 164, protein: 6, carbs: 6, fats: 14 }
];

// ==================== STATE ====================
let favorites = JSON.parse(localStorage.getItem('nutriplanner_favorites')) || []; // Load favorites from storage
let selectedIngredients = [];
let currentRating = 0;

// ==================== DOM ELEMENTS ====================
const mealsGrid = document.getElementById('mealsGrid');
const favoritesGrid = document.getElementById('favoritesGrid');
const categoriesTrack = document.getElementById('categoriesTrack');
const searchInput = document.getElementById('searchInput');
const dietTypeFilter = document.getElementById('dietTypeFilter');
const mealTypeFilter = document.getElementById('mealTypeFilter');
const caloriesMin = document.getElementById('caloriesMin');
const caloriesMax = document.getElementById('caloriesMax');
const allergenFilter = document.getElementById('allergenFilter');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const mealModal = document.getElementById('mealModal');
const modalContent = document.getElementById('modalContent');
const navbar = document.getElementById('navbar');
const mealCount = document.getElementById('mealCount');

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    applyFilters(); 
    renderFavorites();
    renderIngredientDropdown();
    setupEventListeners();
});

// ==================== RENDER FUNCTIONS ====================

// Renders the main meal grid based on filtered data
function renderMeals(mealsToRender) {
    mealsGrid.innerHTML = '';
    if (mealsToRender.length === 0) {
        mealsGrid.innerHTML = `<div class="no-meals"><h3>No meals found</h3></div>`;
        return;
    }
    mealCount.textContent = `${mealsToRender.length} recipes found`;

    mealsToRender.forEach(meal => {
        const isFav = favorites.includes(meal.id);
        const card = document.createElement('div');
        card.className = 'meal-card';
        // Inject data into the card template
        card.innerHTML = `
            <div class="meal-image">
                <img src="${meal.image}" alt="${meal.name}">
                <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(event, ${meal.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${isFav ? '#ef4444' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
            </div>
            <div class="meal-content">
                <h3 class="meal-name">${meal.name}</h3>
                <div class="meal-meta"><span>🔥 ${meal.calories} kcal</span><span>⏱️ ${meal.time}</span></div>
                <button class="view-details-btn" onclick="openModal(${meal.id})">View Recipe</button>
            </div>`;
        mealsGrid.appendChild(card);
    });
}

// Renders the horizontal category slider
function renderCategories() {
    categoriesTrack.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.type}')">
            <div class="category-image"><img src="${cat.image}" alt="${cat.name}"></div>
            <div class="category-info"><span>${cat.name}</span><span>${cat.cal}</span></div>
        </div>
    `).join('');
}

// Renders the favorites section
function renderFavorites() {
    const favMeals = meals.filter(m => favorites.includes(m.id));
    const subtitle = document.getElementById('favoritesSubtitle');
    
    if (favMeals.length === 0) {
        favoritesGrid.innerHTML = `<div class="empty-state"><h3>No favorites yet</h3></div>`;
        subtitle.textContent = "Save your favorites for quick access";
    } else {
        subtitle.textContent = `${favMeals.length} saved meals`;
        favoritesGrid.innerHTML = '';
        favMeals.forEach(meal => {
            const card = document.createElement('div');
            card.className = 'meal-card';
            card.innerHTML = `
                <div class="meal-image"><img src="${meal.image}"></div>
                <div class="meal-content">
                    <h3 class="meal-name">${meal.name}</h3>
                    <button class="view-details-btn" onclick="openModal(${meal.id})">View</button>
                </div>`;
            favoritesGrid.appendChild(card);
        });
    }
}

// Renders ingredient dropdown list
function renderIngredientDropdown() {
    const dropdown = document.getElementById('ingredientDropdown');
    dropdown.innerHTML = ingredientsList.map(ing => `
        <button class="ingredient-option" onclick="addIngredient('${ing.name}')">
            <span>${ing.name}</span><span>${ing.calories} kcal</span>
        </button>
    `).join('');
}

// ==================== LOGIC HANDLERS ====================

// Filter Logic: Chains multiple filter conditions
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const diet = dietTypeFilter.value;
    const type = mealTypeFilter.value;
    const minCal = parseInt(caloriesMin.value) || 0;
    const maxCal = parseInt(caloriesMax.value) || 10000;
    const allergen = allergenFilter.value;

    let filtered = meals.filter(meal => {
        const matchesSearch = meal.name.toLowerCase().includes(searchTerm);
        const matchesDiet = diet ? meal.diet.includes(diet) : true;
        const matchesType = type ? meal.type === type : true;
        const matchesCals = meal.calories >= minCal && meal.calories <= maxCal;
        const matchesAllergen = allergen ? !meal.allergens.includes(allergen) : true;
        
        return matchesSearch && matchesDiet && matchesType && matchesCals && matchesAllergen;
    });

    renderMeals(filtered);
    
    // Show clear button only if filters are active
    const isFilterActive = searchTerm || diet || type || caloriesMin.value || caloriesMax.value || allergen;
    clearFiltersBtn.style.display = isFilterActive ? 'flex' : 'none';
}

// Favorites Logic: Toggle ID in localStorage
function toggleFavorite(event, id) {
    event.stopPropagation(); // Prevent clicking the card underneath
    const index = favorites.indexOf(id);
    
    if (index > -1) {
        favorites.splice(index, 1); // Remove
    } else {
        favorites.push(id); // Add
    }
    
    // Save to LocalStorage
    localStorage.setItem('nutriplanner_favorites', JSON.stringify(favorites));
    
    // Update UI
    applyFilters();
    renderFavorites();
}

// Modal Logic: Opens detail view
function openModal(id) {
    const meal = meals.find(m => m.id === id);
    modalContent.innerHTML = `
        <div class="modal-image"><img src="${meal.image}"></div>
        <div class="modal-content">
            <h2>${meal.name}</h2>
            <p style="margin: 1rem 0;">${meal.calories} kcal | ${meal.time}</p>
            <button class="btn-primary" onclick="toggleFavorite(event, ${id}); openModal(${id});">
                ${favorites.includes(id) ? 'Remove Favorite' : 'Add Favorite'}
            </button>
        </div>`;
    mealModal.classList.add('active');
}

// Calculator Logic: Toggle dropdown visibility
function toggleIngredientDropdown() {
    document.getElementById('ingredientDropdown').classList.toggle('active');
}

// Calculator Logic: Add item and update totals
function addIngredient(name) {
    const ingredient = ingredientsList.find(i => i.name === name);
    const existing = selectedIngredients.find(i => i.name === name);
    
    if (existing) {
        existing.qty++;
    } else {
        selectedIngredients.push({ ...ingredient, qty: 1 });
    }
    
    toggleIngredientDropdown();
    renderCalculatorList();
}

// Calculator Logic: Render list and calculate sums
function renderCalculatorList() {
    const list = document.getElementById('calculatorIngredients');
    const totalsDiv = document.getElementById('nutritionTotals');
    
    if (selectedIngredients.length === 0) {
        list.innerHTML = `<p style="text-align: center; color: #9ca3af; padding: 2rem 0;">Add ingredients</p>`;
        totalsDiv.style.display = 'none';
        return;
    }

    list.innerHTML = selectedIngredients.map(ing => `
        <div class="ingredient-item">
            <div class="ingredient-info"><p>${ing.name}</p><p>${ing.calories * ing.qty} kcal</p></div>
            <div class="ingredient-controls">
                <button class="qty-btn" onclick="updateQty('${ing.name}', -1)">-</button>
                <span class="qty-value">${ing.qty}</span>
                <button class="qty-btn" onclick="updateQty('${ing.name}', 1)">+</button>
            </div>
        </div>
    `).join('');

    // Sum totals
    let totalCals = selectedIngredients.reduce((sum, i) => sum + (i.calories * i.qty), 0);
    document.getElementById('totalCalories').textContent = totalCals;
    totalsDiv.style.display = 'block';
}

function updateQty(name, delta) {
    const ing = selectedIngredients.find(i => i.name === name);
    ing.qty += delta;
    if (ing.qty <= 0) selectedIngredients = selectedIngredients.filter(i => i.name !== name);
    renderCalculatorList();
}

// Star Rating Logic
function updateStars(rating) {
    const stars = document.querySelectorAll('.star-btn');
    stars.forEach((star, index) => {
        star.textContent = index < rating ? '★' : '☆';
        star.style.color = index < rating ? '#000000' : '#d1d5db';
    });
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Scroll effect
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));

    // Filters
    searchInput.addEventListener('input', applyFilters);
    dietTypeFilter.addEventListener('change', applyFilters);
    mealTypeFilter.addEventListener('change', applyFilters);
    clearFiltersBtn.addEventListener('click', () => { searchInput.value=''; dietTypeFilter.value=''; mealTypeFilter.value=''; applyFilters(); });

    // Modals
    mealModal.addEventListener('click', () => mealModal.classList.remove('active'));
    document.getElementById('modalCloseBtn').addEventListener('click', () => mealModal.classList.remove('active'));

    // Mobile & Buttons
    document.getElementById('mobileMenuBtn').addEventListener('click', () => document.getElementById('navLinks').classList.toggle('active'));
    document.getElementById('toggleIngredientBtn').addEventListener('click', toggleIngredientDropdown);
    
    // Star Rating
    document.querySelectorAll('.star-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentRating = this.dataset.rating;
            updateStars(currentRating);
            document.getElementById('feedbackSubmitBtn').disabled = false;
        });
    });
    
    // Forms
    document.getElementById('feedbackForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you!');
        e.target.reset();
        updateStars(0);
    });
}