// State Management
let allDoas = [];

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.getElementById('themeText');
const searchInput = document.getElementById('searchInput');
const doaContainer = document.getElementById('doaContainer');
const html = document.documentElement;

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
}

function updateThemeButton(theme) {
    if (theme === 'dark') {
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light Mode';
    } else {
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark Mode';
    }
}

function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
}

// API Functions
async function fetchDoas() {
    try {
        console.log('Fetching doas from API...');
        const response = await fetch('https://equran.id/api/doa');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('Data received:', result);
        
        // API mengembalikan object dengan property 'data'
        if (result.data && Array.isArray(result.data)) {
            allDoas = result.data;
        } else if (Array.isArray(result)) {
            allDoas = result;
        } else {
            console.error('Unexpected data format:', result);
            throw new Error('Invalid data format');
        }
        
        console.log('Total doas:', allDoas.length);
        displayDoas(allDoas);
    } catch (error) {
        console.error('Error fetching doas:', error);
        showError(error.message);
    }
}

// Display Functions
function displayDoas(doas) {
    if (!doas || doas.length === 0) {
        showNoResults();
        return;
    }

    const doasHTML = doas.map((doa, index) => createDoaCard(doa, index)).join('');
    doaContainer.innerHTML = `<div class="doa-grid">${doasHTML}</div>`;
}

function createDoaCard(doa, index) {
    return `
        <div class="doa-card" style="--index: ${index}">
            <div class="doa-title">
                <span class="badge">#${index + 1}</span>
                ${doa.nama || 'Doa'}
            </div>
            <div class="doa-arabic">${doa.ar || '-'}</div>
            <div class="doa-latin">${doa.tr || '-'}</div>
            <div class="doa-translation">${doa.idn || '-'}</div>
        </div>
    `;
}

function showNoResults() {
    doaContainer.innerHTML = `
        <div class="no-results">
            <h3>🔍 Tidak ada hasil</h3>
            <p>Doa yang Anda cari tidak ditemukan.</p>
        </div>
    `;
}

function showError(message) {
    doaContainer.innerHTML = `
        <div class="no-results">
            <h3>❌ Gagal memuat data</h3>
            <p>Silakan periksa koneksi internet Anda dan coba lagi.</p>
            <p style="font-size: 0.9em; margin-top: 10px; opacity: 0.7;">Error: ${message}</p>
            <button onclick="fetchDoas()" style="margin-top: 20px; padding: 10px 20px; background: var(--accent); color: white; border: none; border-radius: 8px; cursor: pointer;">Coba Lagi</button>
        </div>
    `;
}

// Search Function
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = allDoas.filter(doa => {
        const nama = doa.nama || '';
        return nama.toLowerCase().includes(searchTerm);
    });
    displayDoas(filtered);
}

// Event Listeners
themeToggle.addEventListener('click', toggleTheme);
searchInput.addEventListener('input', handleSearch);

// Initialize App
function init() {
    console.log('Initializing app...');
    initTheme();
    fetchDoas();
}

// Start Application
document.addEventListener('DOMContentLoaded', init);