const API_URL = 'https://api.mock-json-phones.com/phones'; 

// ПОЛНЫЙ МАССИВ ДАННЫХ: Теперь у каждого объекта есть ВСЕ нужные свойства, чтобы фильтры и характеристики не ломались
let localData = [
    {
      "id": "1",
      "name": "Iphone 15 Pro Max",
      "category": "iphone",
      "brand": "iphone",
      "color": "Titanium",
      "storage": "256GB",
      "deliveryDays": 1,
      "price": 799,
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS81OPfpulHLp07fFqoJWXQs8wvY3zFUBZbVEaHzD5uGQ&s=10",
      "description": "Флагманский процессор, дисплей 120 Гц и потрясающая камера для идеальных ночных снимков.",
      "createdAt": "2026-06-30T17:39:49.179Z"
    },
    {
      "id": "2",
      "name": "Iphone 17 Pro Max",
      "category": "iphone",
      "brand": "iphone",
      "color": "Silver",
      "storage": "512GB",
      "deliveryDays": 3,
      "price": 949,
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM0ctEmqBX79KWQnEsHyrmMxg8D0LItxersvZmwbp-7A&s=10",
      "description": "Флагманский смартфон с 6,9-дюймовым экраном Super Retina XDR, сверхмощным чипом A19 Pro",
      "createdAt": "2026-06-30T19:03:31.855Z"
    },
    {
      "id": "3",
      "name": "Samsung Galaxy S24 Ultra",
      "category": "samsung",
      "brand": "samsung",
      "color": "Titanium",
      "storage": "512GB",
      "deliveryDays": 1,
      "price": 1199,
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx1L_qaoixyh5etc4dIVPRtfj-L9u_az4xduWiKh_Iwg&s=10",
      "description": "Камера 200 МП, встроенное электронное перо S Pen и самые современные функции искусственного интеллекта Galaxy AI.",
      "createdAt": "2026-07-01T10:00:00.000Z"
    },
    {
      "id": "4",
      "name": "Redmi Note 13 Pro+",
      "category": "redmi",
      "brand": "redmi",
      "color": "sky-blue",
      "storage": "256GB",
      "deliveryDays": 5,
      "price": 399,
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST6FjVVKfhCNujSbfP0igQYdn8XzKFP27htK1lzVNTyw&s=10",
      "description": "Изогнутый AMOLED дисплей, быстрая зарядка мощностью 120 Вт и отличная защита от влаги стандарта IP68.",
      "createdAt": "2026-07-01T11:00:00.000Z"
    },
    {
      "id": "5",
      "name": "Ноутбук MacBook Pro 16",
      "category": "laptop",
      "brand": "laptop",
      "color": "Space Gray",
      "storage": "1TB",
      "deliveryDays": 3,
      "price": 2499,
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLDSuMQXQL0gEk6GgdsUAKqxpMdeoBigrhNnHXIftFDQ&s=10",
      "description": "Профессиональный рабочий инструмент на базе мощного чипа M3 Max, 32 ГБ оперативной памяти и Liquid Retina XDR экраном.",
      "createdAt": "2026-07-01T12:00:00.000Z"
    }
];

// Элементы UI
const container = document.getElementById('phone-container');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

// Элементы ФИЛЬТРОВ
const searchInput = document.getElementById('search-input');
const priceMinInput = document.getElementById('price-min');
const priceMaxInput = document.getElementById('price-max');
const filterBrand = document.getElementById('filter-brand');
const filterColor = document.getElementById('filter-color');
const filterStorage = document.getElementById('filter-storage');
const filterDelivery = document.getElementById('filter-delivery');
const searchSubmitBtn = document.getElementById('search-submit-btn'); 

// Элементы Админ-модалки
const adminModal = document.getElementById('admin-modal');
const openAdminBtn = document.getElementById('open-admin-btn');
const adminModalClose = document.getElementById('admin-modal-close');
const addPhoneForm = document.getElementById('add-phone-form');

// --- 1. Инициализация данных ---
async function fetchPhones() {
    try {
        // const response = await fetch(API_URL);
        // localData = await response.json();
        updateFilter(); 
    } catch (error) {
        console.error("Ошибка:", error);
        container.innerHTML = `<p style="color: #ef4444; text-align: center; grid-column: 1/-1;">Не удалось загрузить данные.</p>`;
    }
}

function renderPhones(phones) {
    container.innerHTML = ''; 
    if (phones.length === 0) {
        container.innerHTML = `<p style="color: #9ca3af; text-align: center; grid-column: 1/-1; padding: 2rem 0;">Техника с такими параметрами не найдена.</p>`;
        return;
    }

    phones.forEach(phone => {
        // Защита от пустых значений, если данные пришли неполными
        const storage = phone.storage || '256GB';
        const color = phone.color || 'Black';

        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `
            <div>
                <img class="card-img" src="${phone.image}" alt="${phone.name}">
                <div class="card-content">
                    <h3 class="card-title">${phone.name}</h3>
                    <p class="card-desc">${phone.description}</p>
                    <div style="margin-top: 0.5rem; font-size: 0.8rem; color: #6b7280;">
                        <span>${storage}</span> • <span>${color}</span>
                    </div>
                </div>
            </div>
            <div class="card-footer">
                <span class="card-price">$${phone.price}</span>
                <button onclick="fetchPhoneDetails('${phone.id}')" class="card-btn">Характеристики</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- МЕГА ФИЛЬТРАЦИЯ ПО КНОПКЕ "НАЙТИ" ---
function updateFilter() {
    const textQuery = searchInput.value.toLowerCase().trim();
    const minPrice = priceMinInput.value !== '' ? Number(priceMinInput.value) : 0;
    const maxPrice = priceMaxInput.value !== '' ? Number(priceMaxInput.value) : Infinity;
    
    const selectedBrand = filterBrand.value;
    const selectedColor = filterColor.value;
    const selectedStorage = filterStorage.value;
    const selectedDelivery = filterDelivery.value;

    const filteredData = localData.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(textQuery);
        const matchesPrice = item.price >= minPrice && item.price <= maxPrice;
        
        // Сверяем бренд/модель/категорию (используем и brand, и category для надежности)
        const itemBrand = item.brand || item.category || 'all';
        const matchesBrand = (selectedBrand === 'all') || (itemBrand === selectedBrand);
        
        // Сверяем цвет
        const itemColor = item.color || 'Black';
        const matchesColor = (selectedColor === 'all') || (itemColor === selectedColor);
        
        // Сверяем объем памяти
        const itemStorage = item.storage || '256GB';
        const matchesStorage = (selectedStorage === 'all') || (itemStorage === selectedStorage);
        
        // Сверяем срок доставки
        const itemDelivery = item.deliveryDays || 2;
        const matchesDelivery = (selectedDelivery === 'all') || (itemDelivery <= Number(selectedDelivery));

        return matchesSearch && matchesPrice && matchesBrand && matchesColor && matchesStorage && matchesDelivery;
    });

    renderPhones(filteredData);
}

searchSubmitBtn.addEventListener('click', updateFilter);

// --- 2. Детали товара (Исправлено падение из-за undefined свойств) ---
async function fetchPhoneDetails(id) {
    try {
        const phone = localData.find(item => item.id === id);
        if (!phone) return;

        const brand = (phone.brand || phone.category || 'unknown').toUpperCase();
        const color = phone.color || 'Black';
        const storage = phone.storage || '256GB';
        const delivery = phone.deliveryDays || 2;

        modalTitle.innerText = phone.name;
        modalBody.innerHTML = `
            <img class="modal-img" src="${phone.image}" alt="${phone.name}">
            <div class="info-row"><span class="info-label">Модель/Бренд:</span> ${brand}</div>
            <div class="info-row"><span class="info-label">Цвет:</span> ${color}</div>
            <div class="info-row"><span class="info-label">Объем памяти:</span> ${storage}</div>
            <div class="info-row"><span class="info-label">Срок доставки:</span> ${delivery} дн.</div>
            <div class="info-row"><span class="info-label">Описание:</span> ${phone.description}</div>
            <div class="modal-total">
                <span class="info-label">Цена:</span>
                <span class="card-price">$${phone.price}</span>
            </div>
        `;
        openModal(modal);
    } catch (error) {
        console.error("Ошибка:", error);
    }
}

// --- 3. Добавление нового товара (POST-запрос) ---
async function createNewPhone(event) {
    event.preventDefault(); 

    const categorySelect = document.getElementById('phone-category');
    const chosenCategory = categorySelect ? categorySelect.value : "iphone";

    const newPhoneData = {
        createdAt: new Date().toISOString(),
        name: document.getElementById('phone-name').value,
        image: document.getElementById('phone-image').value,
        price: Number(document.getElementById('phone-price').value),
        description: document.getElementById('phone-desc').value,
        category: chosenCategory,
        brand: chosenCategory,
        color: "Black",
        storage: "256GB",
        deliveryDays: 2
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newPhoneData)
        });

        if (response.ok) {
             const createdPhone = await response.json();
             localData.push(createdPhone);
        } else {
             const mockCreatedPhone = { ...newPhoneData, id: String(localData.length + 1) };
             localData.push(mockCreatedPhone);
        }

        // Сброс фильтров
        searchInput.value = '';
        priceMinInput.value = '';
        priceMaxInput.value = '';
        filterBrand.value = 'all';
        filterColor.value = 'all';
        filterStorage.value = 'all';
        filterDelivery.value = 'all';
        
        updateFilter();
        addPhoneForm.reset();
        closeModal(adminModal);
        alert('Товар успешно добавлен!');
    } catch (error) {
        const mockCreatedPhone = { ...newPhoneData, id: String(localData.length + 1) };
        localData.push(mockCreatedPhone);
        updateFilter();
        addPhoneForm.reset();
        closeModal(adminModal);
    }
}

// --- Управление Модальными Окнами ---
function openModal(targetModal) {
    targetModal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeModal(targetModal) {
    targetModal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

modalClose.addEventListener('click', () => closeModal(modal));
modal.querySelector('.modal-overlay').addEventListener('click', () => closeModal(modal));
openAdminBtn.addEventListener('click', () => openModal(adminModal));
adminModalClose.addEventListener('click', () => closeModal(adminModal));
adminModal.querySelector('.modal-overlay').addEventListener('click', () => closeModal(adminModal));
addPhoneForm.addEventListener('submit', createNewPhone);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal(modal);
        closeModal(adminModal);
    }
});

document.addEventListener('DOMContentLoaded', fetchPhones);