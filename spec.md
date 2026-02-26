# Sale Price Calculator Web Application

## Overview
A simple price calculator application that helps users calculate sale prices and item costs based on purchase cost, profit margin, and IVA (tax) percentage. All currency values are displayed in euros (€).

## Core Functionality

### Input Controls
- **Store Profit Margin Dropdown**: Two options (30%, 40%)
- **IVA Dropdown**: Four tax options in ascending order (0%, 4%, 7.5%, 10%, 21%)
- **Purchase Cost Input**: Number input field with euro (€) symbol displayed as input adornment, with arrow buttons disabled on desktop to prevent accidental value changes. Accepts both comma (",") and period (".") as decimal separators - when comma is entered, it is treated as a decimal point for calculations (e.g., "12,50" is interpreted as 12.50)

### Layout
- Store Profit Margin and IVA Rate dropdowns are displayed side by side in the same row on all screen sizes
- Consistent spacing between the two dropdowns maintained across desktop, tablet, and mobile devices
- Responsive design ensures proper alignment and equal width distribution for both dropdowns
- Both dropdowns remain in a single row layout regardless of screen size
- Clean, minimal layout with only the calculator content displayed - no header or footer sections

### Calculations
The application performs real-time calculations when inputs change:
- **Sale Price**: Purchase Cost + (Purchase Cost × Profit Margin %) + (Purchase Cost × IVA %)
- **Item Cost**: Purchase Cost + (Purchase Cost × IVA %)

### Display
- Results are displayed below the input controls with larger, prominent text
- Both "Sale Price" and "Item Cost" values are formatted with euro (€) symbol and use the same primary color styling for consistency
- All calculations update automatically when any input value changes
- Clear labeling for both calculated values with euro currency formatting

## User Interface
- Clean, modern design with centered layout
- Card-style container with padding, rounded corners, and soft shadow
- Responsive design that works on both desktop and mobile devices
- Smooth hover effects on interactive elements
- Consistent spacing throughout the interface
- English language interface
- Focused layout containing only the calculator functionality for a cleaner appearance
- All currency displays use euro (€) symbol throughout the application

## Technical Requirements
- Built with React and TypeScript
- All calculations performed in the frontend
- No backend data storage required
- Real-time calculation updates without page refresh
- Currency formatting with euro (€) symbol for all monetary values
- Input handling that converts comma decimal separators to periods for proper numerical calculations
- Internet Identity alternative origins configuration file must be created at `frontend/public/.well-known/ii-alternative-origins` with content: `{ "alternativeOrigins": ["https://sale-price-calculator.aftabstore.com"] }`
