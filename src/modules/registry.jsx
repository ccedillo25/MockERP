import React from 'react';
import { LayoutDashboard, Calculator, Users, Package, ShoppingCart, Truck, Settings, BookOpen } from 'lucide-react';
import Dashboard from './Core/Dashboard';
import GeneralLedger from './Finance/GeneralLedger';
import AccountsPayable from './Finance/AccountsPayable';
import InventoryManager from './Inventory/InventoryManager';
import PurchaseOrderList from './Procurement/PurchaseOrderList';
import SalesOrderList from './Sales/SalesOrderList';
import SystemConfig from './Settings/SystemConfig';


export const modules = [
    {
        id: 'dashboard',
        name: 'Dashboard',
        path: '/',
        icon: LayoutDashboard,
        element: <Dashboard />,
        description: 'Overview of business performance'
    },

    {
        id: 'sales',
        name: 'Sales (OTC)',
        path: '/sales',
        icon: ShoppingCart,
        element: <SalesOrderList />,
        description: 'Orders, Fulfillment, Invoicing'
    },
    {
        id: 'procurement',
        name: 'Procurement (P2P)',
        path: '/procurement',
        icon: Truck,
        element: <PurchaseOrderList />,
        description: 'Purchase Orders and Receipts'
    },
    {
        id: 'inventory',
        name: 'Inventory',
        path: '/inventory',
        icon: Package,
        element: <InventoryManager />,
        description: 'Items and Stock Management'
    },
    {
        id: 'gl',
        name: 'General Ledger',
        path: '/gl',
        icon: Calculator,
        element: <GeneralLedger />,
        description: 'Chart of Accounts, Journal Entries'
    },
    {
        id: 'ap',
        name: 'Accounts Payable',
        path: '/ap',
        icon: Users,
        element: <AccountsPayable />,
        description: 'Vendors, Bills and Payments'
    },
    {
        id: 'settings',
        name: 'Settings',
        path: '/settings',
        icon: Settings,
        element: <SystemConfig />,
        description: 'System Configuration'
    }
];
