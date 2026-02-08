let skip = 0;
const limit = 10;
let total = 0;

const table = document.getElementById('productTable');
const pageInfo = document.getElementById('pageInfo');

const renderTable = (products) => {
    table.innerHTML = '';

    if (!products || products.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6">No hay productos para mostrar</td>
            </tr>
        `;
        return;
    }

    products.forEach(p => {
        table.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td><img src="${p.thumbnail}"></td>
                <td>${p.title}</td>
                <td>$${p.price}</td>
                <td>${p.category}</td>
                <td>
                    <button onclick="editProduct(${p.id})">✏️</button>
                    <button onclick="removeProduct(${p.id})">🗑</button>
                </td>
            </tr>
        `;
    });
};
;

const loadProducts = async () => {
    try {
        const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
        const data = await res.json();

        console.log(data);

        renderTable(data.products);
        total = data.total;

        pageInfo.textContent = `Página ${skip / limit + 1} de ${Math.ceil(total / limit)}`;
    } catch (error) {
        console.error('Error cargando productos:', error);
    }
};


document.getElementById('nextBtn').onclick = () => {
    if (skip + limit < total) {
        skip += limit;
        loadProducts();
    }
};

document.getElementById('prevBtn').onclick = () => {
    if (skip > 0) {
        skip -= limit;
        loadProducts();
    }
};

document.getElementById('searchBtn').onclick = async () => {
    const q = document.getElementById('searchInput').value.trim();

    if (!q) {
        skip = 0;
        loadProducts();
        return;
    }

    const res = await fetch(`https://dummyjson.com/products/search?q=${q}`);
    const data = await res.json();

    renderTable(data.products);
};


const loadCategories = async () => {
    const categories = await getCategories();
    const select = document.getElementById('categorySelect');

    categories.forEach(cat => {
        select.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
};

document.getElementById('categorySelect').onchange = async (e) => {
    if (!e.target.value) return loadProducts();
    const data = await getProductsByCategory(e.target.value);
    renderTable(data.products);
};

const editProduct = async (id) => {
    const price = prompt('Nuevo precio:');
    if (!price) return;
    await updateProduct(id, { price });
    alert('Producto actualizado');
    loadProducts();
};

const removeProduct = async (id) => {
    if (!confirm('¿Eliminar producto?')) return;
    await deleteProduct(id);
    alert('Producto eliminado');
    loadProducts();
};

loadCategories();
loadProducts();
