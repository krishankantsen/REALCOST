"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catalog = exports.MONEY_KEYS = exports.PERIODS = exports.VERSION = void 0;
exports.validate = validate;
exports.forecast = forecast;
exports.compare = compare;
exports.parseMoney = parseMoney;
exports.rupees = rupees;
exports.defaults = defaults;
/** All money is represented as integer paise. No EMI principal is counted twice. */
exports.VERSION = '1.0.0';
exports.PERIODS = [12, 18, 24, 36];
exports.MONEY_KEYS = ['purchase', 'accessories', 'maintenance', 'financing', 'resale'];
function validate(a) {
    if (!a || !Number.isInteger(a.months) || a.months < 1 || a.months > 120)
        throw new Error('Choose a duration between 1 and 120 months.');
    if (!['New', 'Refurbished', 'Used'].includes(a.condition))
        throw new Error('Invalid condition.');
    for (const k of exports.MONEY_KEYS)
        if (!Number.isSafeInteger(a[k]) || a[k] < 0 || a[k] > 10000000000)
            throw new Error(`Invalid ${k} amount.`);
}
function forecast(a) {
    validate(a);
    const gross = a.purchase + a.accessories + a.maintenance + a.financing;
    const net = gross - a.resale;
    return { version: exports.VERSION, gross, net, monthly: Math.sign(net) * Math.floor((Math.abs(net) + Math.floor(a.months / 2)) / a.months), depreciation: a.purchase - a.resale, months: a.months, confidence: 'unverified' };
}
function compare(a, b) {
    if (a.months !== b.months)
        throw new Error('Compare the same ownership period.');
    const left = forecast(a), right = forecast(b), difference = left.net - right.net;
    return { left, right, difference: Math.abs(difference), monthlyDifference: Math.floor((Math.abs(difference) + Math.floor(a.months / 2)) / a.months), winner: difference === 0 ? 'tie' : difference < 0 ? 'left' : 'right' };
}
/** Convert an explicitly entered rupee decimal to paise without floating-point multiplication. */
function parseMoney(value) {
    const s = value.trim();
    if (!/^\d{1,9}(\.\d{1,2})?$/.test(s))
        throw new Error('Enter a nonnegative amount with up to two decimal places.');
    const [whole, fraction = ''] = s.split('.');
    const amount = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
    if (amount > 10000000000)
        throw new Error('Amount exceeds the supported limit.');
    return amount;
}
function rupees(paise) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: paise % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(paise / 100); }
function defaults(p, months = 24) {
    // Only the 24-month sample is seeded. Other periods retain the editable amount,
    // not a claimed model-based projection. The UI explicitly discloses this.
    return { purchase: p.price, accessories: p.source === 'manual' ? 0 : 400000, maintenance: 0, financing: 0, resale: p.resale24, months, condition: 'New' };
}
exports.catalog = [
    { "id": "apple-iphone-15", "brand": "Apple", "name": "iPhone 15", "storage": "128 GB", "price": 6000000, "resale24": 2800000, "color": "#727C8E", "source": "demo" },
    { "id": "apple-iphone-15-plus", "brand": "Apple", "name": "iPhone 15 Plus", "storage": "256 GB", "price": 6800000, "resale24": 3200000, "color": "#B0ADA4", "source": "demo" },
    { "id": "apple-iphone-16", "brand": "Apple", "name": "iPhone 16", "storage": "128 GB", "price": 7000000, "resale24": 3400000, "color": "#6F8583", "source": "demo" },
    { "id": "apple-iphone-16-pro", "brand": "Apple", "name": "iPhone 16 Pro", "storage": "256 GB", "price": 10500000, "resale24": 5200000, "color": "#88829B", "source": "demo" },
    { "id": "apple-iphone-16e", "brand": "Apple", "name": "iPhone 16e", "storage": "128 GB", "price": 5200000, "resale24": 2300000, "color": "#727C8E", "source": "demo" },
    { "id": "samsung-galaxy-s24", "brand": "Samsung", "name": "Galaxy S24", "storage": "128 GB", "price": 6500000, "resale24": 3000000, "color": "#727C8E", "source": "demo" },
    { "id": "samsung-galaxy-s24-fe", "brand": "Samsung", "name": "Galaxy S24 FE", "storage": "256 GB", "price": 4400000, "resale24": 1800000, "color": "#B0ADA4", "source": "demo" },
    { "id": "samsung-galaxy-s25", "brand": "Samsung", "name": "Galaxy S25", "storage": "128 GB", "price": 7200000, "resale24": 3200000, "color": "#6F8583", "source": "demo" },
    { "id": "samsung-galaxy-s25-ultra", "brand": "Samsung", "name": "Galaxy S25 Ultra", "storage": "256 GB", "price": 11500000, "resale24": 5500000, "color": "#88829B", "source": "demo" },
    { "id": "samsung-galaxy-a56", "brand": "Samsung", "name": "Galaxy A56", "storage": "128 GB", "price": 3800000, "resale24": 1500000, "color": "#727C8E", "source": "demo" },
    { "id": "google-pixel-8a", "brand": "Google", "name": "Pixel 8a", "storage": "128 GB", "price": 3300000, "resale24": 1300000, "color": "#727C8E", "source": "demo" },
    { "id": "google-pixel-9", "brand": "Google", "name": "Pixel 9", "storage": "256 GB", "price": 6000000, "resale24": 2500000, "color": "#B0ADA4", "source": "demo" },
    { "id": "google-pixel-9-pro", "brand": "Google", "name": "Pixel 9 Pro", "storage": "128 GB", "price": 9000000, "resale24": 3800000, "color": "#6F8583", "source": "demo" },
    { "id": "google-pixel-9a", "brand": "Google", "name": "Pixel 9a", "storage": "256 GB", "price": 4500000, "resale24": 1900000, "color": "#88829B", "source": "demo" },
    { "id": "oneplus-oneplus-12", "brand": "OnePlus", "name": "OnePlus 12", "storage": "128 GB", "price": 5300000, "resale24": 2200000, "color": "#727C8E", "source": "demo" },
    { "id": "oneplus-oneplus-13", "brand": "OnePlus", "name": "OnePlus 13", "storage": "256 GB", "price": 6500000, "resale24": 2900000, "color": "#B0ADA4", "source": "demo" },
    { "id": "oneplus-oneplus-13r", "brand": "OnePlus", "name": "OnePlus 13R", "storage": "128 GB", "price": 4100000, "resale24": 1600000, "color": "#6F8583", "source": "demo" },
    { "id": "oneplus-nord-4", "brand": "OnePlus", "name": "Nord 4", "storage": "256 GB", "price": 2800000, "resale24": 1000000, "color": "#88829B", "source": "demo" },
    { "id": "nothing-phone-(2a)", "brand": "Nothing", "name": "Phone (2a)", "storage": "128 GB", "price": 2300000, "resale24": 900000, "color": "#727C8E", "source": "demo" },
    { "id": "nothing-phone-(3a)", "brand": "Nothing", "name": "Phone (3a)", "storage": "256 GB", "price": 2500000, "resale24": 1000000, "color": "#B0ADA4", "source": "demo" },
    { "id": "nothing-phone-(3a)-pro", "brand": "Nothing", "name": "Phone (3a) Pro", "storage": "128 GB", "price": 3000000, "resale24": 1200000, "color": "#6F8583", "source": "demo" },
    { "id": "xiaomi-xiaomi-14", "brand": "Xiaomi", "name": "Xiaomi 14", "storage": "128 GB", "price": 5500000, "resale24": 2300000, "color": "#727C8E", "source": "demo" },
    { "id": "xiaomi-xiaomi-15", "brand": "Xiaomi", "name": "Xiaomi 15", "storage": "256 GB", "price": 6300000, "resale24": 2700000, "color": "#B0ADA4", "source": "demo" },
    { "id": "xiaomi-redmi-note-14-pro", "brand": "Xiaomi", "name": "Redmi Note 14 Pro", "storage": "128 GB", "price": 2600000, "resale24": 900000, "color": "#6F8583", "source": "demo" },
    { "id": "motorola-edge-50-pro", "brand": "Motorola", "name": "Edge 50 Pro", "storage": "128 GB", "price": 2900000, "resale24": 1100000, "color": "#727C8E", "source": "demo" },
    { "id": "motorola-edge-60-pro", "brand": "Motorola", "name": "Edge 60 Pro", "storage": "256 GB", "price": 3100000, "resale24": 1200000, "color": "#B0ADA4", "source": "demo" },
    { "id": "iqoo-iqoo-13", "brand": "iQOO", "name": "iQOO 13", "storage": "128 GB", "price": 5500000, "resale24": 2200000, "color": "#727C8E", "source": "demo" },
    { "id": "iqoo-iqoo-neo-10r", "brand": "iQOO", "name": "iQOO Neo 10R", "storage": "256 GB", "price": 2700000, "resale24": 1000000, "color": "#B0ADA4", "source": "demo" },
    { "id": "vivo-v50", "brand": "Vivo", "name": "V50", "storage": "128 GB", "price": 3500000, "resale24": 1300000, "color": "#727C8E", "source": "demo" },
    { "id": "vivo-x200", "brand": "Vivo", "name": "X200", "storage": "256 GB", "price": 6600000, "resale24": 2700000, "color": "#B0ADA4", "source": "demo" },
];
