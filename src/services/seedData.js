
// Default Chart of Accounts
export const defaultAccounts = [
    // Assets
    { id: '1000', code: '1000', name: 'Cash', type: 'Asset', category: 'Current Asset', balance: 500000 },
    { id: '1100', code: '1100', name: 'Accounts Receivable', type: 'Asset', category: 'Current Asset', balance: 0 },
    { id: '1200', code: '1200', name: 'Inventory Asset', type: 'Asset', category: 'Current Asset', balance: 0 },
    { id: '1500', code: '1500', name: 'Store Fixtures & Equipment', type: 'Asset', category: 'Fixed Asset', balance: 250000 },

    // Liabilities
    { id: '2000', code: '2000', name: 'Accounts Payable', type: 'Liability', category: 'Current Liability', balance: 0 },
    { id: '2010', code: '2010', name: 'Accrued Purchases (GRNI)', type: 'Liability', category: 'Current Liability', balance: 0 },
    { id: '2100', code: '2100', name: 'Sales Tax Payable', type: 'Liability', category: 'Current Liability', balance: 0 },

    // Equity
    { id: '3000', code: '3000', name: 'Owner\'s Capital', type: 'Equity', category: 'Equity', balance: 750000 },
    { id: '3100', code: '3100', name: 'Retained Earnings', type: 'Equity', category: 'Equity', balance: 0 },

    // Revenue
    { id: '4000', code: '4000', name: 'Apparel Sales', type: 'Revenue', category: 'Operating Revenue', balance: 0 },
    { id: '4100', code: '4100', name: 'Accessories Sales', type: 'Revenue', category: 'Operating Revenue', balance: 0 },

    // Expenses
    { id: '5000', code: '5000', name: 'Cost of Goods Sold', type: 'Expense', category: 'COGS', balance: 0 },
    { id: '6000', code: '6000', name: 'Rent Expense (Retail)', type: 'Expense', category: 'Operating Expense', balance: 0 },
    { id: '6100', code: '6100', name: 'Marketing & Brand', type: 'Expense', category: 'Operating Expense', balance: 0 },
    { id: '6200', code: '6200', name: 'Logistics & Shipping', type: 'Expense', category: 'Operating Expense', balance: 0 },
];

export const defaultVendors = [
    { id: 'v1', name: 'Pacific Textiles Co.', email: 'orders@pacifictex.com', terms: 'Net 30' },
    { id: 'v2', name: 'Global Logistics Partners', email: 'billing@glp-shipping.com', terms: 'Net 15' },
    { id: 'v3', name: 'EcoDye Solutions', email: 'invoices@ecodye.com', terms: 'Net 45' },
    { id: 'v4', name: 'Retail Space Mgmt', email: 'rent@mallgroup.com', terms: 'Due on Receipt' },
];

export const defaultCustomers = [
    { id: 'c1', name: 'Beverly Hills Boutique', email: 'buyer@bhboutique.com', type: 'Wholesale' },
    { id: 'c2', name: 'Equinox Gym Store', email: 'retail@equinox.com', type: 'Wholesale' },
    { id: 'c3', name: 'Direct Consumer (Online)', email: 'guest@checkout.com', type: 'Retail' },
];

export const defaultItems = [
    { id: 'i1', sku: 'LEG-AIR-BLK', name: 'Airlift High-Waist Legging', description: 'Black, Size M', cost: 28.00, price: 128.00, soh: 120 },
    { id: 'i2', sku: 'BRA-ALR-WHT', name: 'Alosoft Bra', description: 'White, Size S', cost: 18.00, price: 68.00, soh: 85 },
    { id: 'i3', sku: 'MAT-WAR-PNK', name: 'Warrior Mat', description: 'Pink Rubber', cost: 35.00, price: 100.00, soh: 40 },
    { id: 'i4', sku: 'SHR-ACC-GRY', name: 'Accolade Hoodie', description: 'Heather Grey', cost: 42.00, price: 118.00, soh: 200 },
];
