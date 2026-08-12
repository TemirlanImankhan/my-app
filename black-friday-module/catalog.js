export function renderProducts(products) {
    const list = document.getElementById('product-list');
    if (!list) return;

    list.innerHTML = products.map(p => {
        const finalPrice = p.price * (1 - p.discount / 100);
        return `
        <div class="service-card ${!p.inStock ? 'sold-out' : ''}">
            <div class="discount-tag">-${p.discount}%</div>
            <img src="${p.image}" alt="${p.name}">
            <div class="card-body">
                <h3>${p.name}</h3>
                <div class="price-old">${p.price.toLocaleString()} ₸</div>
                <div class="price-new">${finalPrice.toLocaleString()} ₸</div>
                <button 
                    class="btn-bf" 
                    ${p.inStock ? `onclick="addToCart('${p.id}')"` : 'disabled'}
                >
                    ${p.inStock ? 'В корзину' : 'Мест нет'}
                </button>
            </div>
        </div>
    `}).join('');
}
export function filterAndSort(data, filters) {
    return data
        .filter(p => filters.category === 'all' || p.category === filters.category)
        .filter(p => !filters.onlyStock || p.inStock)
        .sort((a, b) => b.discount - a.discount);
}