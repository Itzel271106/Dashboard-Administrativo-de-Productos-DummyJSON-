const API_URL = 'https://dummyjson.com/products';

const getProducts = (limit, skip) =>
    fetch(`${API_URL}?limit=${limit}&skip=${skip}`).then(r => r.json());

const searchProducts = (query) =>
    fetch(`${API_URL}/search?q=${query}`).then(r => r.json());

const getCategories = () =>
    fetch(`${API_URL}/category-list`).then(r => r.json());

const getProductsByCategory = (category) =>
    fetch(`${API_URL}/category/${category}`).then(r => r.json());

const updateProduct = (id, data) =>
    fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(r => r.json());

const deleteProduct = (id) =>
    fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(r => r.json());
