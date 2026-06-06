// 美食emoji图片映射
const foodEmojis = ['🍅', '🍳', '🥩', '🥗', '🍝', '🍲', '🥘', '🍛', '🥟', '🍜', '🍚', '🍢', '🥠', '🍰', '🧁', '🍪'];

// 示例数据
const sampleRecipes = [
    {
        id: 1,
        name: '番茄炒蛋',
        category: '家常菜',
        servings: 2,
        image: '🍅',
        ingredients: [
            { name: '番茄', amount: '2个' },
            { name: '鸡蛋', amount: '3个' },
            { name: '葱花', amount: '适量' },
            { name: '盐', amount: '少许' },
            { name: '糖', amount: '1勺' }
        ],
        steps: [
            { order: 1, description: '番茄洗净切块，鸡蛋打散加少许盐搅匀' },
            { order: 2, description: '锅中热油，倒入蛋液炒至凝固盛出' },
            { order: 3, description: '锅中留底油，放入番茄翻炒出汁' },
            { order: 4, description: '加入糖和少许盐调味' },
            { order: 5, description: '倒入炒好的鸡蛋翻炒均匀，撒上葱花即可' }
        ],
        notes: '鸡蛋打散时可以加少许水，这样炒出来更嫩',
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        name: '红烧肉',
        category: '家常菜',
        servings: 4,
        image: '🥩',
        ingredients: [
            { name: '五花肉', amount: '500g' },
            { name: '姜', amount: '4片' },
            { name: '葱', amount: '2根' },
            { name: '八角', amount: '2个' },
            { name: '生抽', amount: '2勺' },
            { name: '老抽', amount: '1勺' },
            { name: '料酒', amount: '1勺' },
            { name: '冰糖', amount: '适量' }
        ],
        steps: [
            { order: 1, description: '五花肉切块，冷水下锅焯水去血沫' },
            { order: 2, description: '锅中放少许油，放入冰糖小火炒出焦糖色' },
            { order: 3, description: '放入五花肉翻炒上色' },
            { order: 4, description: '加入葱姜八角，倒入料酒、生抽、老抽' },
            { order: 5, description: '加入开水没过肉，大火烧开转小火炖1小时' },
            { order: 6, description: '大火收汁即可' }
        ],
        notes: '炖的时间越久肉越软糯',
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        name: '清炒时蔬',
        category: '素菜',
        servings: 2,
        image: '🥗',
        ingredients: [
            { name: '时令蔬菜', amount: '300g' },
            { name: '蒜末', amount: '适量' },
            { name: '盐', amount: '少许' },
            { name: '食用油', amount: '适量' }
        ],
        steps: [
            { order: 1, description: '蔬菜洗净切好' },
            { order: 2, description: '锅中热油，爆香蒜末' },
            { order: 3, description: '放入蔬菜大火快炒' },
            { order: 4, description: '加盐调味，出锅即可' }
        ],
        notes: '大火快炒可以保持蔬菜的脆嫩',
        createdAt: new Date().toISOString()
    },
    // 福清特色家常菜
    {
        id: 4,
        name: '福清鱼丸',
        category: '福清特色',
        servings: 4,
        image: '🍡',
        ingredients: [
            { name: '草鱼', amount: '500g' },
            { name: '猪肥肉', amount: '100g' },
            { name: '地瓜粉', amount: '150g' },
            { name: '葱姜', amount: '适量' },
            { name: '盐', amount: '1勺' },
            { name: '味精', amount: '少许' },
            { name: '香油', amount: '少许' }
        ],
        steps: [
            { order: 1, description: '草鱼去骨取肉，猪肥肉切丁' },
            { order: 2, description: '鱼肉用刀背剁成鱼茸，加入肥肉丁搅匀' },
            { order: 3, description: '加入葱姜水、盐、味精调味，分次加入地瓜粉' },
            { order: 4, description: '用力搅拌至有弹性' },
            { order: 5, description: '锅中水微开，用手挤出鱼丸下锅' },
            { order: 6, description: '鱼丸浮起后捞出，煮汤或油炸均可' }
        ],
        notes: '鱼丸要用力搅拌上劲才Q弹',
        createdAt: new Date().toISOString()
    },
    {
        id: 5,
        name: '福清海蛎煎',
        category: '福清特色',
        servings: 2,
        image: '🥘',
        ingredients: [
            { name: '海蛎', amount: '300g' },
            { name: '地瓜粉', amount: '100g' },
            { name: '鸡蛋', amount: '2个' },
            { name: '青蒜', amount: '适量' },
            { name: '盐', amount: '少许' },
            { name: '胡椒粉', amount: '少许' },
            { name: '食用油', amount: '适量' }
        ],
        steps: [
            { order: 1, description: '海蛎洗净沥干，青蒜切末' },
            { order: 2, description: '地瓜粉加少许水调成糊状' },
            { order: 3, description: '海蛎加入粉糊中，加盐、胡椒粉拌匀' },
            { order: 4, description: '平底锅热油，倒入海蛎糊摊平' },
            { order: 5, description: '煎至底部金黄，翻面继续煎' },
            { order: 6, description: '淋入打散的鸡蛋液，撒上青蒜末' },
            { order: 7, description: '煎至鸡蛋凝固即可' }
        ],
        notes: '配甜辣酱或番茄酱味道更佳',
        createdAt: new Date().toISOString()
    },
    {
        id: 6,
        name: '福清芋粿',
        category: '福清特色',
        servings: 4,
        image: '🫘',
        ingredients: [
            { name: '芋头', amount: '500g' },
            { name: '大米', amount: '200g' },
            { name: '干贝', amount: '30g' },
            { name: '虾仁', amount: '50g' },
            { name: '香菇', amount: '3朵' },
            { name: '盐', amount: '适量' },
            { name: '味精', amount: '少许' },
            { name: '葱花', amount: '适量' }
        ],
        steps: [
            { order: 1, description: '大米浸泡4小时后磨成米浆' },
            { order: 2, description: '芋头去皮擦成丝，干贝泡发撕成丝' },
            { order: 3, description: '香菇泡发切丁，虾仁切丁' },
            { order: 4, description: '锅中热油，炒香香菇、干贝、虾仁' },
            { order: 5, description: '加入芋头丝翻炒，加盐调味' },
            { order: 6, description: '倒入米浆拌匀，煮至浓稠' },
            { order: 7, description: '倒入蒸盘，上锅蒸40分钟' },
            { order: 8, description: '冷却后切块，可煎可蒸' }
        ],
        notes: '蒸好的芋粿放凉后煎着吃更香',
        createdAt: new Date().toISOString()
    },
    {
        id: 7,
        name: '福清焖冬粉',
        category: '福清特色',
        servings: 3,
        image: '🍝',
        ingredients: [
            { name: '冬粉', amount: '150g' },
            { name: '五花肉', amount: '100g' },
            { name: '香菇', amount: '3朵' },
            { name: '虾米', amount: '20g' },
            { name: '青菜', amount: '适量' },
            { name: '生抽', amount: '1勺' },
            { name: '蚝油', amount: '1勺' },
            { name: '葱花', amount: '适量' }
        ],
        steps: [
            { order: 1, description: '冬粉用温水泡软，五花肉切片' },
            { order: 2, description: '香菇泡发切片，虾米泡发' },
            { order: 3, description: '锅中热油，炒香五花肉出油' },
            { order: 4, description: '加入香菇、虾米翻炒' },
            { order: 5, description: '加入生抽、蚝油调味' },
            { order: 6, description: '加入适量水烧开，放入冬粉焖煮' },
            { order: 7, description: '汤汁收干前加入青菜翻炒' },
            { order: 8, description: '撒上葱花出锅' }
        ],
        notes: '冬粉不要泡太久，保持Q弹口感',
        createdAt: new Date().toISOString()
    },
    {
        id: 8,
        name: '福清炒米粉',
        category: '福清特色',
        servings: 3,
        image: '🍜',
        ingredients: [
            { name: '米粉', amount: '200g' },
            { name: '瘦肉', amount: '100g' },
            { name: '虾仁', amount: '50g' },
            { name: '豆芽', amount: '100g' },
            { name: '胡萝卜', amount: '半根' },
            { name: '葱', amount: '2根' },
            { name: '生抽', amount: '1勺' },
            { name: '老抽', amount: '少许' },
            { name: '蚝油', amount: '1勺' }
        ],
        steps: [
            { order: 1, description: '米粉用温水泡软后沥干' },
            { order: 2, description: '瘦肉切丝，胡萝卜切丝，葱切段' },
            { order: 3, description: '锅中热油，炒香肉丝至变色' },
            { order: 4, description: '加入虾仁翻炒' },
            { order: 5, description: '加入胡萝卜丝和豆芽翻炒' },
            { order: 6, description: '倒入米粉，加入生抽、老抽、蚝油' },
            { order: 7, description: '大火快速翻炒均匀' },
            { order: 8, description: '加入葱段翻炒几下即可' }
        ],
        notes: '炒米粉要大火快炒才够香',
        createdAt: new Date().toISOString()
    },
    {
        id: 9,
        name: '福清光饼夹肉',
        category: '福清特色',
        servings: 2,
        image: '🥖',
        ingredients: [
            { name: '福清光饼', amount: '2个' },
            { name: '五花肉', amount: '200g' },
            { name: '酸菜', amount: '50g' },
            { name: '香菜', amount: '适量' },
            { name: '蒜蓉', amount: '少许' },
            { name: '辣椒', amount: '适量' }
        ],
        steps: [
            { order: 1, description: '五花肉煮熟后切成薄片' },
            { order: 2, description: '酸菜洗净切好，用少许油炒香' },
            { order: 3, description: '光饼从侧面切开但不切断' },
            { order: 4, description: '蒜蓉、辣椒、酱油调成蘸料' },
            { order: 5, description: '将肉片、酸菜夹入光饼中' },
            { order: 6, description: '淋上蘸料，撒上香菜即可' }
        ],
        notes: '正宗福清光饼要有芝麻和咸香口味',
        createdAt: new Date().toISOString()
    },
    {
        id: 10,
        name: '福清南日鲍炖排骨',
        category: '福清特色',
        servings: 4,
        image: '🥘',
        ingredients: [
            { name: '南日鲍', amount: '6只' },
            { name: '排骨', amount: '500g' },
            { name: '姜片', amount: '适量' },
            { name: '葱段', amount: '适量' },
            { name: '料酒', amount: '1勺' },
            { name: '盐', amount: '少许' }
        ],
        steps: [
            { order: 1, description: '排骨焯水去血沫' },
            { order: 2, description: '南日鲍洗净，用牙刷刷去表面杂质' },
            { order: 3, description: '将排骨、鲍鱼、姜片、葱段放入砂锅' },
            { order: 4, description: '加入料酒和适量清水' },
            { order: 5, description: '大火烧开转小火慢炖1小时' },
            { order: 6, description: '加盐调味即可' }
        ],
        notes: '南日鲍是福清特产，肉质肥美',
        createdAt: new Date().toISOString()
    }
];

// 状态管理
let recipes = [];
let shoppingList = [];

// 本地存储
const STORAGE_KEYS = {
    RECIPES: 'familyKitchen_recipes',
    SHOPPING: 'familyKitchen_shopping'
};

function loadData() {
    const savedRecipes = localStorage.getItem(STORAGE_KEYS.RECIPES);
    const savedShopping = localStorage.getItem(STORAGE_KEYS.SHOPPING);

    if (savedRecipes) {
        recipes = JSON.parse(savedRecipes);
    } else {
        recipes = [...sampleRecipes];
        saveData();
    }

    if (savedShopping) {
        shoppingList = JSON.parse(savedShopping);
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(recipes));
    localStorage.setItem(STORAGE_KEYS.SHOPPING, JSON.stringify(shoppingList));
}

// 页面导航
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    const targetPage = document.getElementById(`${pageName}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });

    if (pageName === 'home') {
        renderHomeRecipes();
    } else if (pageName === 'recipes') {
        renderRecipes();
    } else if (pageName === 'shopping') {
        renderShoppingList();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 渲染食谱卡片
function createRecipeCard(recipe) {
    const ingredientsText = recipe.ingredients
        .slice(0, 3)
        .map(i => i.name)
        .join('、');
    
    const foodEmoji = recipe.image || foodEmojis[Math.floor(Math.random() * foodEmojis.length)];

    return `
        <div class="recipe-card" onclick="showRecipeDetail(${recipe.id})">
            <div class="recipe-card-image">
                <span>${foodEmoji}</span>
            </div>
            <div class="recipe-card-content">
                <div class="recipe-card-header">
                    <h3>${recipe.name}</h3>
                    <span class="recipe-category">${recipe.category}</span>
                </div>
                <p class="recipe-card-ingredients">${ingredientsText}${recipe.ingredients.length > 3 ? '...' : ''}</p>
                <div class="recipe-card-footer">
                    <span class="recipe-servings">${recipe.servings}人份</span>
                    <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToShoppingList(${recipe.id})">
                        🛒 加入清单
                    </button>
                </div>
            </div>
        </div>
    `;
}

// 首页食谱
function renderHomeRecipes() {
    const container = document.getElementById('home-recipes');
    const displayRecipes = recipes.slice(0, 3);
    container.innerHTML = displayRecipes.map(createRecipeCard).join('');
}

// 食谱列表页
function renderRecipes(filter = '') {
    const container = document.getElementById('recipes-list');
    const emptyState = document.getElementById('empty-recipes');
    
    let filteredRecipes = recipes;
    if (filter) {
        filteredRecipes = recipes.filter(recipe =>
            recipe.name.toLowerCase().includes(filter.toLowerCase()) ||
            recipe.category.toLowerCase().includes(filter.toLowerCase())
        );
    }

    if (filteredRecipes.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        container.innerHTML = filteredRecipes.map(createRecipeCard).join('');
    }
}

function searchRecipes() {
    const searchValue = document.getElementById('recipe-search').value;
    renderRecipes(searchValue);
}

// 食谱详情
let currentRecipeId = null;

function showRecipeDetail(id) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;

    currentRecipeId = id;
    document.getElementById('detail-name').textContent = recipe.name;

    const foodEmoji = recipe.image || foodEmojis[Math.floor(Math.random() * foodEmojis.length)];
    
    const container = document.getElementById('recipe-detail-content');
    container.innerHTML = `
        <div class="recipe-detail">
            <div class="detail-section">
                <h3>🍽️ 菜品信息</h3>
                <div style="display: flex; align-items: center; gap: 1.5rem;">
                    <span style="font-size: 4rem;">${foodEmoji}</span>
                    <div>
                        <div style="font-size: 1.5rem; font-weight: 600; color: var(--primary-color);">${recipe.name}</div>
                        <div style="color: var(--text-secondary); margin-top: 0.5rem;">
                            <span class="recipe-category" style="margin-right: 1rem;">${recipe.category}</span>
                            <span>${recipe.servings}人份</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="detail-section">
                <h3>🥬 食材清单</h3>
                <div class="ingredient-tags">
                    ${recipe.ingredients.map(i => `
                        <div class="ingredient-tag">
                            <span class="ingredient-tag-name">${i.name}</span>
                            <span class="ingredient-tag-amount">${i.amount}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="detail-section">
                <h3>📝 做法步骤</h3>
                <div class="steps-list">
                    ${recipe.steps.map(step => `
                        <div class="step-item">
                            <div class="step-counter">${step.order}</div>
                            <div class="step-text">${step.description}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            ${recipe.notes ? `
                <div class="recipe-notes">
                    <h4>💡 小贴士</h4>
                    <p>${recipe.notes}</p>
                </div>
            ` : ''}

            <div class="detail-actions">
                <button class="btn btn-primary" onclick="addToShoppingList(${recipe.id})">
                    🛒 加入购物清单
                </button>
                <button class="btn btn-secondary" onclick="deleteRecipe(${recipe.id})">
                    🗑️ 删除
                </button>
            </div>
        </div>
    `;

    showPage('recipe-detail');
}

// 添加食谱表单
function addIngredient() {
    const container = document.getElementById('ingredients-list');
    const index = container.children.length + 1;
    
    const div = document.createElement('div');
    div.className = 'ingredient-row';
    div.innerHTML = `
        <input type="text" class="ingredient-name" placeholder="食材名称">
        <input type="text" class="ingredient-amount" placeholder="用量">
        <button type="button" class="btn btn-remove" onclick="removeIngredient(this)">×</button>
    `;
    
    container.appendChild(div);
}

function removeIngredient(btn) {
    const container = document.getElementById('ingredients-list');
    if (container.children.length > 1) {
        btn.parentElement.remove();
    }
}

function addStep() {
    const container = document.getElementById('steps-list');
    const index = container.children.length + 1;
    
    const div = document.createElement('div');
    div.className = 'step-row';
    div.innerHTML = `
        <span class="step-number">${index}.</span>
        <textarea class="step-description" placeholder="描述这一步怎么做..."></textarea>
        <button type="button" class="btn btn-remove" onclick="removeStep(this)">×</button>
    `;
    
    container.appendChild(div);
}

function removeStep(btn) {
    const container = document.getElementById('steps-list');
    if (container.children.length > 1) {
        btn.parentElement.remove();
        updateStepNumbers();
    }
}

function updateStepNumbers() {
    const steps = document.querySelectorAll('#steps-list .step-row');
    steps.forEach((step, index) => {
        step.querySelector('.step-number').textContent = `${index + 1}.`;
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('recipe-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            saveNewRecipe();
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageName = this.dataset.page;
            if (pageName) {
                showPage(pageName);
            }
        });
    });

    loadData();
    renderHomeRecipes();
});

function saveNewRecipe() {
    const name = document.getElementById('recipe-name').value.trim();
    const category = document.getElementById('recipe-category').value;
    const servings = parseInt(document.getElementById('recipe-servings').value);
    const notes = document.getElementById('recipe-notes').value.trim();

    const ingredientRows = document.querySelectorAll('.ingredient-row');
    const ingredients = Array.from(ingredientRows).map(row => {
        const name = row.querySelector('.ingredient-name').value.trim();
        const amount = row.querySelector('.ingredient-amount').value.trim();
        return { name, amount };
    }).filter(i => i.name);

    const stepRows = document.querySelectorAll('.step-row');
    const steps = Array.from(stepRows).map((row, index) => {
        const description = row.querySelector('.step-description').value.trim();
        return { order: index + 1, description };
    }).filter(s => s.description);

    if (!name) {
        showNotification('请输入菜名', 'error');
        return;
    }

    if (ingredients.length === 0) {
        showNotification('请至少添加一种食材', 'error');
        return;
    }

    if (steps.length === 0) {
        showNotification('请至少添加一个步骤', 'error');
        return;
    }

    const newRecipe = {
        id: Date.now(),
        name,
        category,
        servings,
        image: foodEmojis[Math.floor(Math.random() * foodEmojis.length)],
        ingredients,
        steps,
        notes,
        createdAt: new Date().toISOString()
    };

    recipes.push(newRecipe);
    saveData();
    
    document.getElementById('recipe-form').reset();
    document.getElementById('ingredients-list').innerHTML = `
        <div class="ingredient-row">
            <input type="text" class="ingredient-name" placeholder="食材名称">
            <input type="text" class="ingredient-amount" placeholder="用量">
            <button type="button" class="btn btn-remove" onclick="removeIngredient(this)">×</button>
        </div>
    `;
    document.getElementById('steps-list').innerHTML = `
        <div class="step-row">
            <span class="step-number">1.</span>
            <textarea class="step-description" placeholder="描述这一步怎么做..."></textarea>
            <button type="button" class="btn btn-remove" onclick="removeStep(this)">×</button>
        </div>
    `;

    showNotification('食谱添加成功！', 'success');
    showPage('recipes');
}

function deleteRecipe(id) {
    if (!confirm('确定要删除这个食谱吗？')) return;
    
    recipes = recipes.filter(r => r.id !== id);
    saveData();
    
    showNotification('食谱已删除', 'success');
    showPage('recipes');
}

// 购物清单
function addToShoppingList(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;

    const existingIngredients = new Set(shoppingList.map(i => i.name));
    
    recipe.ingredients.forEach(ing => {
        if (!existingIngredients.has(ing.name)) {
            shoppingList.push({
                name: ing.name,
                amount: ing.amount,
                checked: false
            });
        }
    });

    saveData();
    renderShoppingList();
    showNotification('食材已加入购物清单！', 'success');
}

function toggleShoppingItem(index) {
    shoppingList[index].checked = !shoppingList[index].checked;
    saveData();
    renderShoppingList();
}

function clearShoppingList() {
    if (!confirm('确定要清空购物清单吗？')) return;
    
    shoppingList = [];
    saveData();
    renderShoppingList();
    showNotification('购物清单已清空', 'success');
}

function copyShoppingList() {
    const text = shoppingList
        .map(item => `${item.checked ? '✓' : '○'} ${item.name} ${item.amount}`)
        .join('\n');
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification('购物清单已复制！', 'success');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showNotification('购物清单已复制！', 'success');
    });
}

function renderShoppingList() {
    const container = document.getElementById('shopping-list');
    const emptyState = document.getElementById('empty-shopping');
    const stats = document.getElementById('shopping-stats');
    const actions = document.getElementById('shopping-actions');

    if (shoppingList.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        stats.style.display = 'none';
        actions.style.display = 'none';
        return;
    }

    emptyState.style.display = 'none';
    stats.style.display = 'flex';
    actions.style.display = 'flex';

    const checkedCount = shoppingList.filter(i => i.checked).length;
    document.getElementById('total-count').textContent = shoppingList.length;
    document.getElementById('checked-count').textContent = checkedCount;
    document.getElementById('unchecked-count').textContent = shoppingList.length - checkedCount;

    container.innerHTML = shoppingList.map((item, index) => `
        <div class="shopping-item ${item.checked ? 'checked' : ''}" onclick="toggleShoppingItem(${index})">
            <div class="shopping-item-checkbox">
                ${item.checked ? '<span class="shopping-item-checkmark">✓</span>' : ''}
            </div>
            <div class="shopping-item-content">
                <div class="shopping-item-name">${item.name}</div>
                ${item.amount ? `<div class="shopping-item-amount">${item.amount}</div>` : ''}
            </div>
        </div>
    `).join('');
}

// 通知
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    
    if (type === 'error') {
        notification.style.borderLeftColor = '#ef5350';
    } else if (type === 'success') {
        notification.style.borderLeftColor = '#66bb6a';
    } else {
        notification.style.borderLeftColor = 'var(--primary-color)';
    }

    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}
