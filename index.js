// ============================================
// CONFIGURATION & CONSTANTS
// ============================================

const API_BASE_URL = 'https://api.frankfurter.app';
const FLAG_CDN = 'https://flagcdn.com/w40';
const DEFAULT_FLAG = 'https://flagcdn.com/w40/un.png';
const MAX_HISTORY_ITEMS = 10;

// Comprehensive currency to country code mapping for ALL world countries
// Includes Pakistan, West Indies/Caribbean, and all major + minor nations globally
const CURRENCY_TO_COUNTRY = {
    // Americas
    'USD': 'us',  // United States
    'CAD': 'ca',  // Canada
    'MXN': 'mx',  // Mexico
    'BRL': 'br',  // Brazil
    'ARS': 'ar',  // Argentina
    'CLP': 'cl',  // Chile
    'COP': 'co',  // Colombia
    'PEN': 'pe',  // Peru
    'VEF': 've',  // Venezuela
    'UYU': 'uy',  // Uruguay
    'PYG': 'py',  // Paraguay
    'BOB': 'bo',  // Bolivia
    'CRC': 'cr',  // Costa Rica
    'GTQ': 'gt',  // Guatemala
    'HNL': 'hn',  // Honduras
    'NIO': 'ni',  // Nicaragua
    'PAB': 'pa',  // Panama
    'DOP': 'do',  // Dominican Republic
    'CUP': 'cu',  // Cuba
    'HTG': 'ht',  // Haiti
    
    // Caribbean / West Indies
    'JMD': 'jm',  // Jamaica
    'TTD': 'tt',  // Trinidad and Tobago
    'BBD': 'bb',  // Barbados
    'BSD': 'bs',  // Bahamas
    'BZD': 'bz',  // Belize
    'XCD': 'ag',  // East Caribbean Dollar (Antigua, Dominica, Grenada, St. Kitts, St. Lucia, St. Vincent)
    'AWG': 'aw',  // Aruba
    'ANG': 'cw',  // Netherlands Antilles
    'KYD': 'ky',  // Cayman Islands
    'BMD': 'bm',  // Bermuda
    
    // Europe
    'EUR': 'eu',  // European Union
    'GBP': 'gb',  // United Kingdom
    'CHF': 'ch',  // Switzerland
    'NOK': 'no',  // Norway
    'SEK': 'se',  // Sweden
    'DKK': 'dk',  // Denmark
    'ISK': 'is',  // Iceland
    'PLN': 'pl',  // Poland
    'CZK': 'cz',  // Czech Republic
    'HUF': 'hu',  // Hungary
    'RON': 'ro',  // Romania
    'BGN': 'bg',  // Bulgaria
    'HRK': 'hr',  // Croatia
    'RSD': 'rs',  // Serbia
    'TRY': 'tr',  // Turkey
    'UAH': 'ua',  // Ukraine
    'RUB': 'ru',  // Russia
    'BYN': 'by',  // Belarus
    'MDL': 'md',  // Moldova
    'MKD': 'mk',  // North Macedonia
    'ALL': 'al',  // Albania
    'BAM': 'ba',  // Bosnia and Herzegovina
    'GEL': 'ge',  // Georgia
    'AMD': 'am',  // Armenia
    'AZN': 'az',  // Azerbaijan
    
    // Asia
    'PKR': 'pk',  // Pakistan ★ INCLUDED
    'INR': 'in',  // India
    'BDT': 'bd',  // Bangladesh
    'LKR': 'lk',  // Sri Lanka
    'NPR': 'np',  // Nepal
    'BTN': 'bt',  // Bhutan
    'MVR': 'mv',  // Maldives
    'AFN': 'af',  // Afghanistan
    'CNY': 'cn',  // China
    'JPY': 'jp',  // Japan
    'KRW': 'kr',  // South Korea
    'KPW': 'kp',  // North Korea
    'TWD': 'tw',  // Taiwan
    'HKD': 'hk',  // Hong Kong
    'MOP': 'mo',  // Macau
    'MNT': 'mn',  // Mongolia
    'THB': 'th',  // Thailand
    'VND': 'vn',  // Vietnam
    'LAK': 'la',  // Laos
    'KHR': 'kh',  // Cambodia
    'MMK': 'mm',  // Myanmar
    'MYR': 'my',  // Malaysia
    'SGD': 'sg',  // Singapore
    'BND': 'bn',  // Brunei
    'IDR': 'id',  // Indonesia
    'PHP': 'ph',  // Philippines
    'TJS': 'tj',  // Tajikistan
    'UZS': 'uz',  // Uzbekistan
    'KZT': 'kz',  // Kazakhstan
    'KGS': 'kg',  // Kyrgyzstan
    'TMT': 'tm',  // Turkmenistan
    
    // Middle East
    'SAR': 'sa',  // Saudi Arabia
    'AED': 'ae',  // United Arab Emirates
    'QAR': 'qa',  // Qatar
    'KWD': 'kw',  // Kuwait
    'BHD': 'bh',  // Bahrain
    'OMR': 'om',  // Oman
    'YER': 'ye',  // Yemen
    'IQD': 'iq',  // Iraq
    'IRR': 'ir',  // Iran
    'JOD': 'jo',  // Jordan
    'LBP': 'lb',  // Lebanon
    'SYP': 'sy',  // Syria
    'ILS': 'il',  // Israel
    'EGP': 'eg',  // Egypt
    
    // Africa
    'ZAR': 'za',  // South Africa
    'NGN': 'ng',  // Nigeria
    'KES': 'ke',  // Kenya
    'GHS': 'gh',  // Ghana
    'TZS': 'tz',  // Tanzania
    'UGX': 'ug',  // Uganda
    'ETB': 'et',  // Ethiopia
    'ZMW': 'zm',  // Zambia
    'ZWL': 'zw',  // Zimbabwe
    'BWP': 'bw',  // Botswana
    'NAD': 'na',  // Namibia
    'SZL': 'sz',  // Eswatini
    'LSL': 'ls',  // Lesotho
    'MGA': 'mg',  // Madagascar
    'MUR': 'mu',  // Mauritius
    'SCR': 'sc',  // Seychelles
    'MWK': 'mw',  // Malawi
    'RWF': 'rw',  // Rwanda
    'BIF': 'bi',  // Burundi
    'DJF': 'dj',  // Djibouti
    'ERN': 'er',  // Eritrea
    'SOS': 'so',  // Somalia
    'SDG': 'sd',  // Sudan
    'SSP': 'ss',  // South Sudan
    'AOA': 'ao',  // Angola
    'MZN': 'mz',  // Mozambique
    'XAF': 'cm',  // Central African CFA franc (Cameroon, CAR, Chad, Congo, Equatorial Guinea, Gabon)
    'XOF': 'sn',  // West African CFA franc (Benin, Burkina Faso, Ivory Coast, Mali, Niger, Senegal, Togo)
    'MAD': 'ma',  // Morocco
    'TND': 'tn',  // Tunisia
    'DZD': 'dz',  // Algeria
    'LYD': 'ly',  // Libya
    'MRU': 'mr',  // Mauritania
    'GMD': 'gm',  // Gambia
    'SLE': 'sl',  // Sierra Leone
    'GNF': 'gn',  // Guinea
    'LRD': 'lr',  // Liberia
    'CVE': 'cv',  // Cape Verde
    'STN': 'st',  // São Tomé and Príncipe
    'CDF': 'cd',  // Democratic Republic of Congo
    'KMF': 'km',  // Comoros
    
    // Oceania
    'AUD': 'au',  // Australia
    'NZD': 'nz',  // New Zealand
    'FJD': 'fj',  // Fiji
    'PGK': 'pg',  // Papua New Guinea
    'WST': 'ws',  // Samoa
    'SBD': 'sb',  // Solomon Islands
    'TOP': 'to',  // Tonga
    'VUV': 'vu',  // Vanuatu
    'XPF': 'pf',  // CFP franc (French Polynesia, New Caledonia, Wallis and Futuna)
};

// ============================================
// STATE MANAGEMENT
// ============================================

const state = {
    currencies: {},
    selectedFrom: 'USD',
    selectedTo: 'EUR',
    amount: 1,
    exchangeRate: null,
    isLoading: false,
    conversionHistory: []
};

// ============================================
// DOM ELEMENTS
// ============================================

const elements = {
    amount: document.getElementById('amount'),
    fromSelected: document.getElementById('fromSelected'),
    toSelected: document.getElementById('toSelected'),
    fromDropdown: document.getElementById('fromDropdown'),
    toDropdown: document.getElementById('toDropdown'),
    fromSearch: document.getElementById('fromSearch'),
    toSearch: document.getElementById('toSearch'),
    fromList: document.getElementById('fromList'),
    toList: document.getElementById('toList'),
    swapBtn: document.getElementById('swapBtn'),
    convertBtn: document.getElementById('convertBtn'),
    resultContainer: document.getElementById('resultContainer'),
    resultAmount: document.getElementById('resultAmount'),
    resultRate: document.getElementById('resultRate'),
    errorContainer: document.getElementById('errorContainer'),
    errorMessage: document.getElementById('errorMessage'),
    copyBtn: document.getElementById('copyBtn'),
    historyCard: document.getElementById('historyCard'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn')
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format number with commas and decimals
 */
function formatNumber(number, decimals = 2) {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(number);
}

/**
 * Get flag URL for currency code
 */
function getFlagUrl(currencyCode) {
    const countryCode = CURRENCY_TO_COUNTRY[currencyCode];
    if (!countryCode) return DEFAULT_FLAG;
    return `${FLAG_CDN}/${countryCode}.png`;
}

/**
 * Show/hide loading state
 */
function setLoading(isLoading) {
    state.isLoading = isLoading;
    const btnText = elements.convertBtn.querySelector('.btn-text');
    const btnLoader = elements.convertBtn.querySelector('.btn-loader');
    
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'flex';
        elements.convertBtn.disabled = true;
    } else {
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        elements.convertBtn.disabled = false;
    }
}

/**
 * Show error message
 */
function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorContainer.style.display = 'flex';
    elements.resultContainer.style.display = 'none';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        elements.errorContainer.style.display = 'none';
    }, 5000);
}

/**
 * Hide error message
 */
function hideError() {
    elements.errorContainer.style.display = 'none';
}

// ============================================
// LOCAL STORAGE FUNCTIONS
// ============================================

/**
 * Load saved preferences from localStorage
 */
function loadPreferences() {
    try {
        const savedFrom = localStorage.getItem('lastFromCurrency');
        const savedTo = localStorage.getItem('lastToCurrency');
        const savedHistory = localStorage.getItem('conversionHistory');
        
        if (savedFrom && state.currencies[savedFrom]) {
            state.selectedFrom = savedFrom;
        }
        if (savedTo && state.currencies[savedTo]) {
            state.selectedTo = savedTo;
        }
        if (savedHistory) {
            state.conversionHistory = JSON.parse(savedHistory);
            displayHistory();
        }
    } catch (error) {
        console.error('Error loading preferences:', error);
    }
}

/**
 * Save preferences to localStorage
 */
function savePreferences() {
    try {
        localStorage.setItem('lastFromCurrency', state.selectedFrom);
        localStorage.setItem('lastToCurrency', state.selectedTo);
        localStorage.setItem('conversionHistory', JSON.stringify(state.conversionHistory));
    } catch (error) {
        console.error('Error saving preferences:', error);
    }
}

/**
 * Add conversion to history
 */
function addToHistory(from, to, amount, result, rate) {
    const historyItem = {
        from,
        to,
        amount: parseFloat(amount),
        result: parseFloat(result),
        rate: parseFloat(rate),
        timestamp: new Date().toISOString()
    };
    
    state.conversionHistory.unshift(historyItem);
    
    // Keep only last 10 items
    if (state.conversionHistory.length > MAX_HISTORY_ITEMS) {
        state.conversionHistory = state.conversionHistory.slice(0, MAX_HISTORY_ITEMS);
    }
    
    savePreferences();
    displayHistory();
}

/**
 * Display conversion history
 */
function displayHistory() {
    if (state.conversionHistory.length === 0) {
        elements.historyCard.style.display = 'none';
        return;
    }
    
    elements.historyCard.style.display = 'block';
    elements.historyList.innerHTML = '';
    
    state.conversionHistory.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        const date = new Date(item.timestamp);
        const formattedDate = date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        historyItem.innerHTML = `
            <div class="history-conversion">
                ${formatNumber(item.amount)} ${item.from} = ${formatNumber(item.result)} ${item.to}
            </div>
            <div class="history-timestamp">
                ${formattedDate} • Rate: ${formatNumber(item.rate, 4)}
            </div>
        `;
        
        elements.historyList.appendChild(historyItem);
    });
}

/**
 * Clear conversion history
 */
function clearHistory() {
    if (confirm('Are you sure you want to clear your conversion history?')) {
        state.conversionHistory = [];
        savePreferences();
        displayHistory();
    }
}

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetch available currencies from API
 */
async function fetchCurrencies() {
    try {
        const response = await fetch(`${API_BASE_URL}/currencies`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch currencies');
        }
        
        const data = await response.json();
        state.currencies = data;
        
        // Load saved preferences after currencies are loaded
        loadPreferences();
        
        // Initialize dropdowns
        initializeDropdowns();
        
    } catch (error) {
        console.error('Error fetching currencies:', error);
        showError('Failed to load currencies. Please check your internet connection and refresh the page.');
        
        // Fallback to common currencies if API fails
        state.currencies = {
            'USD': 'United States Dollar',
            'EUR': 'Euro',
            'GBP': 'British Pound Sterling',
            'JPY': 'Japanese Yen',
            'AUD': 'Australian Dollar',
            'CAD': 'Canadian Dollar',
            'CHF': 'Swiss Franc',
            'CNY': 'Chinese Yuan',
            'INR': 'Indian Rupee'
        };
        
        initializeDropdowns();
    }
}

/**
 * Fetch exchange rate and convert
 */
async function convertCurrency() {
    // Validation
    const amount = parseFloat(elements.amount.value);
    
    if (!amount || amount <= 0 || isNaN(amount)) {
        showError('Please enter a valid amount greater than 0');
        elements.amount.focus();
        return;
    }
    
    if (state.selectedFrom === state.selectedTo) {
        showError('Please select different currencies');
        return;
    }
    
    hideError();
    setLoading(true);
    
    try {
        const response = await fetch(
             `${API_BASE_URL}/latest?from=${state.selectedFrom}&to=${state.selectedTo }`
        );
        
        if (!response.ok) {
            throw new Error('Failed to fetch exchange rate');
        }
        
        const data = await response.json();
        const rate = data.rates[state.selectedTo];
        const result = amount * rate;
        
        // Display result
        elements.resultAmount.textContent = `${formatNumber(result)} ${state.selectedTo}`;
        elements.resultRate.textContent = `1 ${state.selectedFrom} = ${formatNumber(rate, 4)} ${state.selectedTo}`;
        elements.resultContainer.style.display = 'block';
        
        // Store rate
        state.exchangeRate = rate;
        
        // Add to history
        addToHistory(state.selectedFrom, state.selectedTo, amount, result, rate);
        
        // Save preferences
        savePreferences();
        
    } catch (error) {
        console.error('Error converting currency:', error);
        showError('Failed to convert currency. Please try again later.');
    } finally {
        setLoading(false);
    }
}

// ============================================
// DROPDOWN FUNCTIONS
// ============================================

/**
 * Create dropdown item HTML
 */
function createDropdownItem(code, name) {
    const item = document.createElement('div');
    item.className = 'dropdown-item';
    item.setAttribute('role', 'option');
    item.setAttribute('data-currency', code);
    
    const flagUrl = getFlagUrl(code);
    
    item.innerHTML = `
        <img 
            src="${flagUrl}" 
            alt="${name}" 
            class="flag-icon"
            onerror="this.src='${DEFAULT_FLAG}'"
        >
        <div class="currency-info">
            <div class="currency-code">${code}</div>
            <div class="currency-name">${name}</div>
        </div>
    `;
    
    return item;
}

/**
 * Update selected currency display
 */
function updateSelectedDisplay(type) {
    const currency = type === 'from' ? state.selectedFrom : state.selectedTo;
    const element = type === 'from' ? elements.fromSelected : elements.toSelected;
    const name = state.currencies[currency];
    const flagUrl = getFlagUrl(currency);
    
    element.innerHTML = `
        <img 
            src="${flagUrl}" 
            alt="${name}" 
            class="flag-icon"
            onerror="this.src='${DEFAULT_FLAG}'"
        >
        <div class="currency-info">
            <div class="currency-code">${currency}</div>
            <div class="currency-name">${name}</div>
        </div>
        <svg class="dropdown-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
    `;
}

/**
 * Populate dropdown list
 */
function populateDropdown(type, searchTerm = '') {
    const list = type === 'from' ? elements.fromList : elements.toList;
    list.innerHTML = '';
    
    const filteredCurrencies = Object.entries(state.currencies).filter(([code, name]) => {
        const search = searchTerm.toLowerCase();
        return code.toLowerCase().includes(search) || name.toLowerCase().includes(search);
    });
    
    if (filteredCurrencies.length === 0) {
        list.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--text-tertiary);">No currencies found</div>';
        return;
    }
    
    filteredCurrencies.forEach(([code, name]) => {
        const item = createDropdownItem(code, name);
        
        // Highlight selected currency
        if ((type === 'from' && code === state.selectedFrom) || 
            (type === 'to' && code === state.selectedTo)) {
            item.setAttribute('aria-selected', 'true');
        }
        
        // Click handler
        item.addEventListener('click', () => {
            if (type === 'from') {
                state.selectedFrom = code;
                updateSelectedDisplay('from');
            } else {
                state.selectedTo = code;
                updateSelectedDisplay('to');
            }
            closeDropdown(type);
        });
        
        list.appendChild(item);
    });
}

/**
 * Open dropdown
 */
function openDropdown(type) {
    const dropdown = type === 'from' ? elements.fromDropdown : elements.toDropdown;
    const selected = type === 'from' ? elements.fromSelected : elements.toSelected;
    const search = type === 'from' ? elements.fromSearch : elements.toSearch;
    
    // Close other dropdown
    const otherType = type === 'from' ? 'to' : 'from';
    closeDropdown(otherType);
    
    dropdown.classList.add('active');
    selected.classList.add('active');
    
    // Focus search input
    setTimeout(() => search.focus(), 100);
    
    // Populate list
    populateDropdown(type);
}

/**
 * Close dropdown
 */
function closeDropdown(type) {
    const dropdown = type === 'from' ? elements.fromDropdown : elements.toDropdown;
    const selected = type === 'from' ? elements.fromSelected : elements.toSelected;
    const search = type === 'from' ? elements.fromSearch : elements.toSearch;
    
    dropdown.classList.remove('active');
    selected.classList.remove('active');
    search.value = '';
}

/**
 * Toggle dropdown
 */
function toggleDropdown(type) {
    const dropdown = type === 'from' ? elements.fromDropdown : elements.toDropdown;
    
    if (dropdown.classList.contains('active')) {
        closeDropdown(type);
    } else {
        openDropdown(type);
    }
}

/**
 * Initialize dropdowns
 */
function initializeDropdowns() {
    updateSelectedDisplay('from');
    updateSelectedDisplay('to');
    
    // Click handlers
    elements.fromSelected.addEventListener('click', () => toggleDropdown('from'));
    elements.toSelected.addEventListener('click', () => toggleDropdown('to'));
    
    // Search handlers
    elements.fromSearch.addEventListener('input', (e) => {
        populateDropdown('from', e.target.value);
    });
    
    elements.toSearch.addEventListener('input', (e) => {
        populateDropdown('to', e.target.value);
    });
    
    // Keyboard navigation
    elements.fromSelected.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleDropdown('from');
        }
    });
    
    elements.toSelected.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleDropdown('to');
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-wrapper')) {
            closeDropdown('from');
            closeDropdown('to');
        }
    });
}

// ============================================
// SWAP FUNCTION
// ============================================

/**
 * Swap from and to currencies
 */
function swapCurrencies() {
    const temp = state.selectedFrom;
    state.selectedFrom = state.selectedTo;
    state.selectedTo = temp;
    
    updateSelectedDisplay('from');
    updateSelectedDisplay('to');
    
    savePreferences();
}

// ============================================
// COPY TO CLIPBOARD
// ============================================

/**
 * Copy result to clipboard
 */
async function copyToClipboard() {
    const resultText = elements.resultAmount.textContent;
    
    try {
        await navigator.clipboard.writeText(resultText);
        
        // Visual feedback
        const originalText = elements.copyBtn.innerHTML;
        elements.copyBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Copied!
        `;
        elements.copyBtn.style.background = 'var(--success-color)';
        elements.copyBtn.style.color = 'var(--bg-primary)';
        elements.copyBtn.style.borderColor = 'var(--success-color)';
        
        setTimeout(() => {
            elements.copyBtn.innerHTML = originalText;
            elements.copyBtn.style.background = '';
            elements.copyBtn.style.color = '';
            elements.copyBtn.style.borderColor = '';
        }, 2000);
        
    } catch (error) {
        console.error('Failed to copy:', error);
        showError('Failed to copy to clipboard');
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
    // Convert button
    elements.convertBtn.addEventListener('click', convertCurrency);
    
    // Swap button
    elements.swapBtn.addEventListener('click', swapCurrencies);
    
    // Copy button
    elements.copyBtn.addEventListener('click', copyToClipboard);
    
    // Clear history button
    elements.clearHistoryBtn.addEventListener('click', clearHistory);
    
    // Enter key on amount input
    elements.amount.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            convertCurrency();
        }
    });
    
    // Amount input validation
    elements.amount.addEventListener('input', () => {
        hideError();
    });
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the application
 */
async function init() {
    console.log('Currency Converter initializing...');
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Fetch currencies
    await fetchCurrencies();
    
    console.log('Currency Converter ready!');
}

// Start the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}