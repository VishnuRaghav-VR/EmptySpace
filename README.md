# EmptySpace

EmptySpace is a React and Vite property discovery website. It includes home, sale, rental, search, property detail, sign-in, and registration pages.

## Frontend

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Run the frontend checks:

```sh
npm run lint
npm run build
```

Styles are grouped by UI area in `src/css/` and loaded in order from `src/index.css`.

## API

The frontend API client uses `http://localhost:8000` by default. Start the FastAPI backend there and configure its MongoDB and JWT environment variables before using live property data or account forms. When live property loading is unavailable, the home page shows the included sample listings.
