/**
 * api.js — Centralized fetch wrapper
 * All backend calls go through these helpers.
 */

const API_BASE = 'http://localhost:5000/api';

/** Retrieve stored auth token */
function getToken() {
  return localStorage.getItem('token');
}

/** Build auth header */
function authHeader() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/** Core fetch wrapper */
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...authHeader(),
      ...(options.headers || {}),
    },
    ...options,
  };

  if (config.body && typeof config.body !== 'string') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(url, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `HTTP ${response.status}`);
  }

  return data;
}

/* ===== Auth API ===== */
const AuthAPI = {
  register: (body) => apiFetch('/auth/register', { method: 'POST', body }),
  login:    (body) => apiFetch('/auth/login',    { method: 'POST', body }),
  adminLogin:(body)=> apiFetch('/auth/admin/login',{ method:'POST', body }),
};

/* ===== Events API ===== */
const EventsAPI = {
  getAll:   (params = '') => apiFetch(`/events${params}`),
  getById:  (id)          => apiFetch(`/events/${id}`),
  create:   (body)        => apiFetch('/events', { method: 'POST', body }),
  update:   (id, body)    => apiFetch(`/events/${id}`, { method: 'PUT', body }),
  delete:   (id)          => apiFetch(`/events/${id}`, { method: 'DELETE' }),
};

/* ===== Registrations API ===== */
const RegistrationsAPI = {
  register:          (eventId) => apiFetch(`/registrations/${eventId}`, { method: 'POST' }),
  cancel:            (eventId) => apiFetch(`/registrations/${eventId}`, { method: 'DELETE' }),
  getMy:             ()        => apiFetch('/registrations/my'),
  getAll:            ()        => apiFetch('/registrations/all'),
  getForEvent:       (eventId) => apiFetch(`/registrations/event/${eventId}`),
  updateStatus:      (id, status) => apiFetch(`/registrations/${id}/status`, { method: 'PUT', body: { status } }),
};

/* ===== Toast helper ===== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="toast-icon fas ${icons[type] || icons.info}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ===== Auth state helpers ===== */
function saveAuth(data) {
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data));
}

function getUser() {
  try { return JSON.parse(localStorage.getItem('user')); }
  catch { return null; }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

function requireStudent() {
  const user = getUser();
  if (!user || user.role !== 'student') {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function requireAdmin() {
  const user = getUser();
  if (!user || user.role !== 'admin') {
    window.location.href = 'admin-login.html';
    return false;
  }
  return true;
}

function redirectIfLoggedIn() {
  const user = getUser();
  if (user && user.role === 'student') window.location.href = 'student-dashboard.html';
  if (user && user.role === 'admin')   window.location.href = 'admin-dashboard.html';
}

/* ===== Category badge helper ===== */
function categoryBadge(cat) {
  const cls = { Cultural:'badge-cultural', Technical:'badge-technical', Sports:'badge-sports', Workshop:'badge-workshop', Seminar:'badge-seminar', Other:'badge-other' };
  return `<span class="badge ${cls[cat] || 'badge-other'}">${cat}</span>`;
}

/* ===== Format date ===== */
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { weekday:'short', year:'numeric', month:'long', day:'numeric' });
}

function isUpcoming(dateStr) {
  return new Date(dateStr) >= new Date();
}

/* ===== Seat bar ===== */
function seatBar(registered, total) {
  const pct = Math.min((registered / total) * 100, 100);
  const full = pct >= 100;
  const available = total - registered;
  return `
    <div class="seat-bar-wrap">
      <div class="seat-bar-bg">
        <div class="seat-bar-fill ${full ? 'full' : ''}" style="width:${pct}%"></div>
      </div>
      <div class="seat-bar-label">${full ? 'Fully Booked' : `${available} seats available`} · ${registered}/${total}</div>
    </div>`;
}
