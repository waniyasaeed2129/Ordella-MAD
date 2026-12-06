# Ordella — MAD First Deliverable

A React Native + Expo mobile UI prototype for the Ordella small-business storefront and order-management concept.

## Scope
- Static/pseudo data only.
- No database, Supabase, API, or backend connection.
- Working screen navigation.
- Basic form validation on login, signup, shop profile, and add-product forms.
- Shop logo and banner selection from the device photo library.
- Product image selection from the device photo library.
- Hide/restore products in the customer-facing preview.
- Storefront template and font-style selection with a customer preview screen.
- Separate screen files so each screen can be committed independently.

## Requirements
- Node.js LTS
- VS Code
- Expo Go on an Android phone, or an Android emulator

## Run the project
Open this folder in VS Code, then open the integrated terminal:

```bash
npm install
npx expo install --fix
npx expo start
```

Scan the QR code with Expo Go, or press `a` to launch an Android emulator.

If Expo reports a package compatibility issue, run:

```bash
npx expo install --fix
```

## Demo login
The login screen is prefilled:
- Email: `owner@ordella.demo`
- Password: `Password123`

These are demo-only values. The app does not authenticate against a server.

## Image selection
The app uses `expo-image-picker` to select shop logos, banners, and product photos from the device gallery. Selected image URIs are kept in app memory only; they are not uploaded or saved to a backend.

## Screens included
1. Welcome
2. Login
3. Signup
4. Forgot Password
5. Seller Dashboard
6. Shop Profile
7. Template Selection
8. Products
9. Add Product
10. Orders
11. Order Details
12. Settings
13. Customer storefront preview

## Git: one commit per screen
Initialize Git in this folder (if it is not already a repository):

```bash
git init
git add App.js package.json app.json babel.config.js src/theme.js src/components/UI.js src/data/sampleData.js
git commit -m "Set up Expo project and shared UI components"
```

Then commit screens separately as you complete/review them. Example:

```bash
git add src/screens/WelcomeScreen.js
git commit -m "Add welcome screen"

git add src/screens/LoginScreen.js
git commit -m "Add login screen with validation"

git add src/screens/SignupScreen.js
git commit -m "Add signup screen with validation"

git add src/screens/ForgotPasswordScreen.js
git commit -m "Add forgot password screen"

git add src/screens/DashboardScreen.js
git commit -m "Add seller dashboard screen"

git add src/screens/ShopProfileScreen.js
git commit -m "Add shop profile screen"

git add src/screens/TemplateScreen.js
git commit -m "Add storefront template selection screen"

git add src/screens/ProductsScreen.js
git commit -m "Add products screen"

git add src/screens/AddProductScreen.js
git commit -m "Add product form with validation"

git add src/screens/OrdersScreen.js
git commit -m "Add orders screen"

git add src/screens/OrderDetailsScreen.js
git commit -m "Add order details screen"

git add src/screens/SettingsScreen.js
git commit -m "Add settings screen"
```

Do not make one final commit containing all screens. Test and commit each screen as its own unit.

## Important
This is an academic first-deliverable prototype. Form submissions and sample data are local demo interactions only. No data is persisted to a database. Shop and product changes are held in local React state and reset when the app is restarted.


## Published storefront link behavior
On the seller dashboard, tap the displayed published storefront URL (`ordella.app/thecozycrumb`). It opens the customer-facing storefront preview screen. The preview uses the current local shop profile, selected font, banner/logo, and active products. This is a simulated published-link flow for the first deliverable; it does not open a real public website or require a backend.
