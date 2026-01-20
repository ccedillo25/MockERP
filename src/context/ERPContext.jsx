import React, { createContext, useContext, useReducer } from 'react';
import { defaultAccounts, defaultVendors, defaultItems, defaultCustomers } from '../services/seedData';

const ERPContext = createContext();

const initialState = {
    accounts: defaultAccounts,
    transactions: [],
    vendors: defaultVendors,
    customers: defaultCustomers,
    items: defaultItems || [],
    bills: [],
    purchaseOrders: [],
    salesOrders: [],
    systemConfig: {
        discountAccountId: '',
        taxAccountId: '2100',
        shippingAccountId: '6200'
    }
};

const erpReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TRANSACTION':
            const { transaction } = action.payload;
            const newAccounts = state.accounts.map(account => {
                const debitLine = transaction.lines.find(l => l.accountId === account.id && l.type === 'Debit');
                const creditLine = transaction.lines.find(l => l.accountId === account.id && l.type === 'Credit');
                const debitAmount = debitLine ? parseFloat(debitLine.amount) : 0;
                const creditAmount = creditLine ? parseFloat(creditLine.amount) : 0;
                if (debitAmount === 0 && creditAmount === 0) return account;
                let balanceChange = 0;
                if (['Asset', 'Expense'].includes(account.type)) {
                    balanceChange = debitAmount - creditAmount;
                } else {
                    balanceChange = creditAmount - debitAmount;
                }
                return { ...account, balance: account.balance + balanceChange };
            });
            return { ...state, transactions: [transaction, ...state.transactions], accounts: newAccounts };

        case 'ADD_ACCOUNT': return { ...state, accounts: [...state.accounts, action.payload.account] };
        case 'UPDATE_CONFIG': return { ...state, systemConfig: action.payload.config };
        case 'ADD_BILL': return { ...state, bills: [action.payload.bill, ...state.bills] };
        case 'ADD_VENDOR': return { ...state, vendors: [...state.vendors, action.payload.vendor] };
        case 'UPDATE_STOCK':
            const { itemId, newQuantity } = action.payload;
            return { ...state, items: state.items.map(item => item.id === itemId ? { ...item, soh: newQuantity } : item) };

        // P2P
        case 'ADD_PO': return { ...state, purchaseOrders: [action.payload.po, ...state.purchaseOrders] };
        case 'UPDATE_PO_STATUS':
            return {
                ...state,
                purchaseOrders: state.purchaseOrders.map(po => po.id === action.payload.id ? { ...po, status: action.payload.status } : po)
            };

        // OTC
        case 'ADD_SO': return { ...state, salesOrders: [action.payload.so, ...state.salesOrders] };
        case 'UPDATE_SO_STATUS':
            return {
                ...state,
                salesOrders: state.salesOrders.map(so => so.id === action.payload.id ? { ...so, status: action.payload.status } : so)
            };

        default: return state;
    }
};

export const ERPProvider = ({ children }) => {
    const [state, dispatch] = useReducer(erpReducer, initialState);

    const updateConfig = (config) => dispatch({ type: 'UPDATE_CONFIG', payload: { config } });
    const addAccount = (account) => dispatch({ type: 'ADD_ACCOUNT', payload: { account } });

    // --- CORE GL & HELPER ---
    const createJournalEntry = (entry) => {
        const totalDebits = entry.lines.filter(l => l.type === 'Debit').reduce((sum, l) => sum + parseFloat(l.amount), 0);
        const totalCredits = entry.lines.filter(l => l.type === 'Credit').reduce((sum, l) => sum + parseFloat(l.amount), 0);

        if (Math.abs(totalDebits - totalCredits) > 0.02) {
            alert(`Error: Debits ($${totalDebits.toFixed(2)}) != Credits ($${totalCredits.toFixed(2)})`);
            return null;
        }
        const transaction = {
            id: `TXN-${Date.now()}`,
            date: entry.date,
            memo: entry.memo,
            lines: entry.lines,
            source: entry.source || 'Journal Entry',
            explanation: entry.explanation
        };
        dispatch({ type: 'ADD_TRANSACTION', payload: { transaction } });
        return transaction;
    };

    const adjustStock = (itemId, adjustmentQty, reason) => {
        const item = state.items.find(i => i.id === itemId);
        if (!item) return null;
        const newSoh = item.soh + adjustmentQty;
        const amount = Math.abs(adjustmentQty) * item.cost;

        let lines = [];
        if (adjustmentQty > 0) {
            lines = [
                { accountId: '1200', type: 'Debit', amount: amount },
                { accountId: '3000', type: 'Credit', amount: amount }
            ];
        } else {
            lines = [
                { accountId: '5000', type: 'Debit', amount: amount },
                { accountId: '1200', type: 'Credit', amount: amount }
            ];
        }
        const txn = createJournalEntry({
            date: new Date().toISOString().split('T')[0],
            memo: `Stock Adj: ${item.sku} (${adjustmentQty}) - ${reason}`,
            lines, source: 'Inventory',
            explanation: adjustmentQty > 0
                ? "Inventory increased (Debit Asset), recognized generic gain (Credit Income)."
                : "Inventory decreased (Credit Asset), recognized Cost of Goods Sold (Debit Expense)."
        });
        dispatch({ type: 'UPDATE_STOCK', payload: { itemId, newQuantity: newSoh } });
        return txn;
    };

    // --- PROCURE TO PAY (P2P) ---
    const createPO = (poData) => {
        const po = { id: `PO-${Date.now()}`, status: 'Open', ...poData };
        dispatch({ type: 'ADD_PO', payload: { po } });
        return po;
    };

    const receivePO = (poId) => {
        const po = state.purchaseOrders.find(p => p.id === poId);
        if (!po) return null;

        const totalValue = po.lines.reduce((sum, line) => sum + (line.qty * line.cost), 0);

        po.lines.forEach(line => {
            const item = state.items.find(i => i.id === line.itemId);
            if (item) {
                dispatch({ type: 'UPDATE_STOCK', payload: { itemId: item.id, newQuantity: item.soh + parseInt(line.qty) } });
            }
        });

        const glLines = [
            { accountId: '1200', type: 'Debit', amount: totalValue },
            { accountId: '2010', type: 'Credit', amount: totalValue }
        ];
        const txn = createJournalEntry({
            date: new Date().toISOString().split('T')[0],
            memo: `Item Receipt for PO #${po.id}`,
            lines: glLines, source: 'Receiving',
            explanation: "Items received into warehouse. Debited Inventory Asset, Credited Accrued Purchases (Liability) because we haven't received the bill yet."
        });

        dispatch({ type: 'UPDATE_PO_STATUS', payload: { id: poId, status: 'Received' } });
        return txn;
    };

    const billPO = (poId) => {
        const po = state.purchaseOrders.find(p => p.id === poId);
        if (!po) return null;
        const totalValue = po.lines.reduce((sum, line) => sum + (line.qty * line.cost), 0);

        const lines = [
            { accountId: '2010', type: 'Debit', amount: totalValue },
            { accountId: '2000', type: 'Credit', amount: totalValue }
        ];
        const txn = createJournalEntry({
            date: new Date().toISOString().split('T')[0],
            memo: `Bill for PO #${po.id}`,
            lines: lines, source: 'Accounts Payable',
            explanation: "Vendor Bill received. Reversing Accrual (Debit Liability) and moving it to Accounts Payable (Credit Liability) to be paid later."
        });

        const bill = {
            id: `BILL-${Date.now()}`, status: 'Open', vendorId: po.vendorId, vendorName: po.vendorName,
            amount: totalValue, date: new Date().toISOString().split('T')[0], dueDate: '2026-02-15'
        };
        dispatch({ type: 'ADD_BILL', payload: { bill } });
        dispatch({ type: 'UPDATE_PO_STATUS', payload: { id: poId, status: 'Billed' } });
        return txn;
    };


    // --- ORDER TO CASH (OTC) ---
    const createSO = (soData) => {
        const so = { id: `SO-${Date.now()}`, status: 'Pending Fulfillment', ...soData };
        dispatch({ type: 'ADD_SO', payload: { so } });
        return so;
    };

    const fulfillSO = (soId) => {
        const so = state.salesOrders.find(s => s.id === soId);
        if (!so) return null;

        let totalCost = 0;
        so.lines.forEach(line => {
            const item = state.items.find(i => i.id === line.itemId);
            if (item) {
                totalCost += (item.cost * line.qty);
                dispatch({ type: 'UPDATE_STOCK', payload: { itemId: item.id, newQuantity: item.soh - parseInt(line.qty) } });
            }
        });

        const lines = [
            { accountId: '5000', type: 'Debit', amount: totalCost },
            { accountId: '1200', type: 'Credit', amount: totalCost }
        ];
        const txn = createJournalEntry({
            date: new Date().toISOString().split('T')[0],
            memo: `Fulfillment for SO #${so.id}`,
            lines: lines, source: 'Fulfillment',
            explanation: "Items shipped to customer. Recognized Expense (Debit COGS) and reduced Inventory Asset (Credit)."
        });

        dispatch({ type: 'UPDATE_SO_STATUS', payload: { id: soId, status: 'Fulfilled' } });
        return txn;
    };

    const invoiceSO = (soId) => {
        const so = state.salesOrders.find(s => s.id === soId);
        if (!so) return null;

        const totalRevenue = so.lines.reduce((sum, line) => sum + (line.qty * line.price), 0);
        const discount = so.lines.reduce((sum, line) => sum + (line.discount || 0), 0);
        const netRevenue = totalRevenue - discount;

        const lines = [
            { accountId: '1100', type: 'Debit', amount: netRevenue },
            { accountId: '4000', type: 'Credit', amount: totalRevenue }
        ];

        // Logic for explanation
        let expl = "Customer Invoiced. Recognized Revenue (Credit) and established right to cash (Debit AR).";

        if (discount > 0) {
            const discountAccountId = state.systemConfig?.discountAccountId;
            if (discountAccountId) {
                lines.push({ accountId: discountAccountId, type: 'Debit', amount: discount });
                expl += " Also recorded the Discount (Debit Contra-Revenue) to reduce net sales tracked.";
            } else {
                const revLine = lines.find(l => l.accountId === '4000');
                revLine.amount = netRevenue;
                expl += " (Note: Discount reduced directly from Revenue because no separate account is configured).";
            }
        }

        const txn = createJournalEntry({
            date: new Date().toISOString().split('T')[0],
            memo: `Invoice for SO #${so.id}`,
            lines: lines, source: 'Accounts Receivable',
            explanation: expl
        });

        dispatch({ type: 'UPDATE_SO_STATUS', payload: { id: soId, status: 'Invoiced' } });
        return txn;
    };

    const payBill = (billId) => {
        const bill = state.bills.find(b => b.id === billId);
        if (!bill) return null;
        const lines = [
            { accountId: '2000', type: 'Debit', amount: bill.amount },
            { accountId: '1000', type: 'Credit', amount: bill.amount }
        ];
        const txn = createJournalEntry({
            date: new Date().toISOString().split('T')[0], memo: `Payment for Bill ${bill.id}`,
            lines, source: 'Payments',
            explanation: "Cash paid to Vendor. Reduced Cash (Credit Asset) and extinguished Liability (Debit AP)."
        });
        return txn;
    };

    return (
        <ERPContext.Provider value={{
            state,
            createJournalEntry,
            createPO, receivePO, billPO,
            createSO, fulfillSO, invoiceSO,
            payBill, adjustStock,
            updateConfig, addAccount
        }}>
            {children}
        </ERPContext.Provider>
    );
};

export const useERP = () => useContext(ERPContext);
