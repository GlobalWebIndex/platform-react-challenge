# 🐱 Cat Gallery App

A responsive and interactive React app for cat lovers, built for a take-home assignment. It integrates with [TheCatAPI](https://thecatapi.com/) to display random cat images, breed information, and manage favorite cats using the official API endpoints.

---

## 🚀 Features

- 🖼️ View a gallery of 10 random cat images with the ability to "Load More"
- 📌 Click on any image to open a **modal** with detailed info about the image and its breed
- 💾 Mark/unmark an image as **favorite**, using the Cat API’s `/favourites` endpoint
- 🧬 View a list of all **cat breeds** with detail modals and associated breed images
- ❤️ Dedicated **Favorites** page to see, manage, and remove your liked images
- 🔗 Modal URLs are **shareable** – you can copy/paste links directly to friends

---

## 🧱 Tech Stack

| Tech                                                                                                 | Why it's used                              |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Vite](https://vitejs.dev/)                                                                          | Fast local development                     |
| [React](https://reactjs.org/)                                                                        | Component-based UI                         |
| [TypeScript](https://www.typescriptlang.org/)                                                        | Type safety                                |
| [React Router](https://reactrouter.com/)                                                             | Declarative routing and modals via routes  |
| [TanStack Query v5](https://tanstack.com/query/latest)                                               | Data fetching, caching, infinite scrolling |
| [Tailwind CSS v4](https://tailwindcss.com/)                                                          | Utility-first styling                      |
| [Vitest](https://vitest.dev/) + [RTL](https://testing-library.com/docs/react-testing-library/intro/) | Unit/integration testing                   |

---

## 🧪 Testing

Tests are written with Vitest and React Testing Library

```bash
npm run test
```

## 🔧 Setup Instructions

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Run tests

```bash
npm run test
```

### API Integration Notes

#### ⚠️ **API Key Handling Warning**

This application currently stores the API key in the frontend (via `.env` file), which is **not secure** for production applications. Client-side API keys can be easily extracted from browser code.

## 🧠 Design Decisions

- No global state manager (Zustand/Recoil/etc.) — all state is local or in React Query cache

- React Query is used to abstract fetch logic, handle infinite scroll, and cache favorites

- No UI framework (MUI, Radix) — minimal custom components were used to keep things lean and accessible

- Testing during development, not after, to ensure better component isolation and confidence

```

```
