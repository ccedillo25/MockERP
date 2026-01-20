# NexusERP - Mock ERP System

Welcome to NexusERP, a mock Enterprise Resource Planning system designed for learning accounting principles and ERP architecture.

## Project Structure

This project is built with React and Vite. It demonstrates a modular architecture common in large-scale applications.

### Key Directories

- **`src/modules/`**: This is where the core business logic lives. Each folder represents a distinct functional area of the ERP.
  - **`Core/`**: Dashboard and system-wide settings.
  - **`Finance/`**: General Ledger, Accounts Payable, Accounts Receivable.
  - **`Inventory/`**: Item management and stock tracking.
  
- **`src/modules/registry.jsx`**: **Crucial Code**. This file acts as the "plugin system". To add a new module:
  1. Create your component in `src/modules/<YourModule>/`.
  2. Import it in `registry.jsx`.
  3. Add it to the `modules` array with a unique ID, path, and icon.
  The Sidebar and Router automatically pick up changes here.

- **`src/components/`**: Reusable UI components.
  - **`Layout.jsx`**: The main application shell.
  - **`Sidebar.jsx`**: Dynamic navigation based on the registry.

## Learning Goals

1. **General Ledger**: The heart of the system. Learn about Debits, Credits, and Journal Entries.
2. **Procure-to-Pay (P2P)**: Follow the money out. PO -> Receipt -> Bill -> Payment.
3. **Order-to-Cash (O2C)**: Follow the money in. Sales Order -> Fulfillment -> Invoice -> Payment.

## Getting Started

1. Run `npm install` to install dependencies.
2. Run `npm run dev` to start the local server.
3. Open `http://localhost:5173`.
