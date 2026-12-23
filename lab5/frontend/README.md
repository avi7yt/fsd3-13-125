# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 🛍️ React Product Listing App

A responsive product listing application built using **React.js and Tailwind CSS**. This project fetches product data from the DummyJSON API and displays it in a modern, responsive card-based layout.

## 🚀 Features

- Fetch products dynamically from an external REST API.
- Display product images, titles, prices, ratings, and categories.
- Responsive product grid using Tailwind CSS.
- Loading state while fetching API data.
- Error handling for failed API requests.
- Reusable Product component.
- Dynamic rendering of products using JavaScript `map()`.

## 🛠️ Tech Stack

- **React.js** – Component-based UI development.
- **JavaScript (ES6+)** – Async/await, array methods, destructuring, and spread operator.
- **Tailwind CSS** – Responsive styling and modern UI.
- **Fetch API** – Fetching data from external APIs.
- **DummyJSON API** – Providing product data.

## 📚 React Concepts Learned

Through this project, I practiced:

1. **useState** – Managing component state.
2. **useEffect** – Handling side effects and API calls.
3. **API Integration** – Fetching and processing external data.
4. **Async/Await** – Handling asynchronous operations.
5. **Props** – Passing data between React components.
6. **Component Reusability** – Creating reusable Product components.
7. **Array map()** – Dynamically rendering product lists.
8. **Spread Operator** – Passing object properties as component props.
9. **Conditional Rendering** – Displaying loading and error states.
10. **Error Handling** – Using try/catch/finally.

## 📂 Project Structure

```text
src/
├── components/
│   └── Product.jsx
├── ProductList.jsx
├── App.jsx
└── main.jsx
```

## 🌐 API Reference

**DummyJSON Products API**

https://dummyjson.com/products

The API provides product information, including:
- Product ID
- Title
- Price
- Rating
- Category
- Thumbnail

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd your-project-name
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## 🎯 Learning Objective

The main objective of this project was to understand React fundamentals, especially state management, side effects, API integration, component communication, and dynamic UI rendering.

## 🔮 Future Improvements

- Search products by title.
- Filter products by category.
- Sort products by price.
- Implement shopping cart functionality.
- Add product details pages.
- Implement pagination.

---

**Built with ❤️ while learning React.js.**