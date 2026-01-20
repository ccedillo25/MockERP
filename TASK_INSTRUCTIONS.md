# ERP Analyst Certification: Tracking Sales Discounts

Welcome to your first Implementation Project! You are now a Business Analyst (BA) for NexusERP.

**Your Goal:** Configured the system to track Sales Discounts in a specific General Ledger account. 

### Why is this important?
Selling $100 of goods for $90 (10% off) is mechanically the same as selling it for $90. 
*However*, for Finance, it is **VERY** different. 
- **Scenario A (Net):** Revenue = $90.
- **Scenario B (Gross):** Revenue = $100, Discount = $10.
We want Scenario B, so leadership can see *how much* revenue we are "giving away" in discounts.

---

## 🚀 Interactive Mission

I have built a special module for you called **"Implementation"**.
Go to: **[http://localhost:5174/analyst](http://localhost:5174/analyst)**

### Your Instructions:

1.  **Read the Requirement**: The first step on the screen explains the business need.
2.  **Create the Account**:
    *   Click the link to the **General Ledger**.
    *   Create a new account:
        *   **Code**: `4200`
        *   **Name**: `Sales Discounts`
        *   **Type**: `Revenue` (It will function as a contra-revenue).
3.  **Configure the System**:
    *   Go to **Settings** (bottom left).
    *   Find the "Discount Configuration" box.
    *   Select your new `4200 - Sales Discounts` account.
    *   Click Save.
4.  **Test It**:
    *   Go to **Sales (OTC)**.
    *   Create a Sales Order. You will see a NEW field for "Discount".
    *   Add an item and give a $10 discount.
    *   **Invoice** the order.
5.  **Verify**:
    *   Go to **General Ledger -> Journal Entries**.
    *   You should see a special entry with a Debit to Sales Discounts!

### Success Criteria
If you return to the **Implementation** tab, you will see green checkboxes as you complete each step. Good luck!
