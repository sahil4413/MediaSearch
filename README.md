# MediaSearch 🚀

Welcome to **MediaSearch**! This is a web application built with React that allows you to search for and collect your favorite photos, videos, and GIFs from across the internet—all in one place!

## 💡 What Problem Does This Solve?

Have you ever needed a high-quality photo from Unsplash, a video from Pexels, and a GIF from Giphy, but hated jumping between three different websites to find them? 

**MediaSearch solves this problem by providing a unified search interface.** It connects to multiple media platforms simultaneously. You can search for any keyword, view the results in a beautiful modern design, and save your favorites to your personal "Collection" for easy access later.

## 🛠️ Technologies & Libraries Used

This project brings together some of the most popular and powerful tools in modern web development:

* **[React](https://react.dev/) (with Vite):** The core JavaScript library used to build the interactive user interface using reusable components. Vite makes the development server incredibly fast.
* **[Redux Toolkit](https://redux-toolkit.js.org/) (`@reduxjs/toolkit` & `react-redux`):** Used for global "State Management." It maintains the state of your saved items in the "Collection", allowing different parts of the app (like the header count and the collection page) to stay in sync automatically.
* **[Tailwind CSS](https://tailwindcss.com/) (`@tailwindcss/vite`):** A utility-first CSS framework. It allows for rapid styling by applying pre-existing classes directly into the JSX/HTML, creating a beautiful, dark-themed, and mobile-responsive layout without writing custom CSS files.
* **[Axios](https://axios-http.com/):** A helpful library used to seamlessly make HTTP requests across the web to fetch live data from external services.
* **[React Toastify](https://fkhadra.github.io/react-toastify/):** Provides the sleek, customizable popup notifications (toasts) that appear when you successfully add or remove an item from your collection.

## 🔌 APIs Integrated

This project fetches real, live data from the following external platforms:
1. **Unsplash API:** For high-quality, professional photographs.
2. **Pexels API:** For beautiful stock videos.
3. **Giphy API:** For animated GIFs.

## 🚀 How to Run Locally

1. Clone or download the repository to your local machine.
2. Ensure you have Node.js installed.
3. Open a terminal in the project directory and run `npm install` to download all the necessary dependencies.
4. Create a `.env` file in the root directory and add your API keys (you will need to generate free developer keys from Unsplash, Pexels, and Giphy):
   ```env
   VITE_UNSPLASH_KEY=your_unsplash_api_key_here
   VITE_PEXELS_KEY=your_pexels_api_key_here
   VITE_GIPHY_KEY=your_giphy_api_key_here
   ```
5. Run `npm run dev` to start the live local development server.
6. Open the provided `http://localhost:5173` link in your web browser!
