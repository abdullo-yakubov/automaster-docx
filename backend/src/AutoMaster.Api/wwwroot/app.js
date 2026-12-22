const pages = document.querySelectorAll('.page');
const navButtons = document.querySelectorAll('.nav-btn');
const modal = document.getElementById('modal');
const saveBtn = document.getElementById('save-order');
const cancelBtn = document.getElementById('cancel-order');
const newOrderBtn = document.getElementById('new-order-btn');

const state = { orders: [], customers: [], dashboard: null };

function showPage(name) {
  pages.forEach(page => page.classList.toggle('active', page.id === `${name}-page`));
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.page === name));
  document.getElementById('page-title').textContent = name === 'dashboard' ? 'Дашборд' : name === 'orders' ? 'Заказы' : 'Клиенты';
}

navButtons.forEach(btn => btn.addEventListener('click', () => showPage(btn.dataset.page)));
newOrderBtn?.addEventListener('click', () => modal.classList.remove('hidden'));
cancelBtn?.addEventListener('click', () => modal.classList.add('hidden'));

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error('Ошибка сети');
  return response.json();
}

async function loadDashboard() {
  try {
    state.dashboard = await fetchJson('/api/dashboard');
    const cards = document.getElementById('dashboard-cards');
    cards.innerHTML = `
      <div class="stat-card"><div>Выручка</div><strong>${state.dashboard.totalRevenue.toLocaleString()} TJS</strong><small>Завершено заказов ${state.dashboard.totalOrders}</small></div>
      <div class="stat-card"><div>Активных заказов</div><strong>${state.dashboard.activeOrders}</strong><small>Текущая загрузка</small></div>
      <div class="stat-card"><div>Клиентов</div><strong>${state.dashboard.customers}</strong><small>Всего клиентов</small></div>
      <div class="stat-card"><div>Низкий запас</div><strong>${state.dashboard.lowStockParts}</strong><small>Позиции на складе</small></div>
    `;
  } catch (error) {
    console.error(error);
  }
}

async function loadOrders() {
  try {
    state.orders = await fetchJson('/api/orders');
    const list = document.getElementById('orders-list');
    const preview = document.getElementById('orders-preview');
    list.innerHTML = state.orders.map(order => `
      <div class="item">
        <strong>${order.clientName} • ${order.car}</strong>
        <small>${order.service}</small>
        <div>${order.total.toLocaleString()} TJS · ${order.status}</div>
      </div>
    `).join('');
    preview.innerHTML = state.orders.slice(0, 4).map(order => `
      <div class="item">
        <strong>${order.clientName}</strong>
        <small>${order.car}</small>
        <div>${order.total.toLocaleString()} TJS</div>
      </div>
    `).join('');
  } catch (error) {
    console.error(error);
  }
}

async function loadCustomers() {
  try {
    state.customers = await fetchJson('/api/customers');
    const list = document.getElementById('customers-list');
    list.innerHTML = state.customers.map(customer => `
      <div class="item">
        <strong>${customer.name}</strong>
        <small>${customer.phone} · ${customer.car}</small>
        <div>${customer.totalPaid.toLocaleString()} TJS · ${customer.points} баллов</div>
      </div>
    `).join('');
  } catch (error) {
    console.error(error);
  }
}

async function submitOrder() {
  const request = {
    clientName: document.getElementById('new-order-client').value.trim(),
    clientPhone: document.getElementById('new-order-phone').value.trim(),
    car: document.getElementById('new-order-car').value.trim(),
    plate: document.getElementById('new-order-plate').value.trim(),
    service: document.getElementById('new-order-service').value.trim(),
    price: parseFloat(document.getElementById('new-order-price').value) || 0,
    partsPrice: 0,
    mechanicId: 1,
    note: '',
    mileage: 0,
    priority: 'Normal'
  };

  try {
    await fetchJson('/api/orders', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(request)
    });
    modal.classList.add('hidden');
    await refresh();
  } catch (error) {
    console.error(error);
  }
}

saveBtn?.addEventListener('click', submitOrder);

async function refresh() {
  await Promise.all([loadDashboard(), loadOrders(), loadCustomers()]);
}

refresh();