# Cat Lover App

A modern React + TypeScript application for browsing cat images and breeds and favouriting cats, powered by [The Cat API](https://thecatapi.com/). Built with [Vite](https://vitejs.dev/) for fast development and [Emotion](https://emotion.sh/docs/introduction) for styling.

## Features

- Browse random cat images
- Modal View for each cat image
- Explore cat breeds
- Add or remove images from your favourites
- Responsive, clean UI with modal navigation
- Type-safe codebase with TypeScript
- Unit tests with [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**

   ```sh
   git clone https://github.com/nikosmouratidis/cat-lover-app.git
   cd cat-lover-app
   ```

2. **Install dependencies:**

   ```sh
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory and add your Cat API key:

   ```
   VITE_API_KEY='your-cat-api-key'
   ```

   > You can get a free API key from [The Cat API](https://thecatapi.com/).

   For the scope of this interview and only .env file with an API key already exists.

### Running the App

Start the development server:

```sh
npm run dev
# or
yarn dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```sh
npm run build
# or
yarn build
```

### Preview Production Build

```sh
npm run preview
# or
yarn preview
```

### Running Tests

```sh
npm test
# or
yarn test
```

## Project Structure

```
src/
  components/      # React components (pages, common, layouts)
  hooks/           # Custom React hooks for data fetching and state
  api/             # API utilities for The Cat API
  constants/       # App-wide constants and config
  theme/           # Theme and styling helpers
  utils/           # Utility functions
  @types/          # TypeScript type definitions
  __tests__/       # Unit tests
public/            # Static assets
```

## Linting & Formatting

- Lint code: `npm run lint`
- Format code: `npm run format`

## License

MIT

---

Made with ❤️ for cat lovers!
