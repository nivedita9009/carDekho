# CarFinder API (Backend)

Node.js + Express + MongoDB backend powering the CarFinder recommendation platform.

## Setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your MongoDB Atlas URI and (optionally) an OpenAI key
npm run seed   # populates MongoDB with 90+ realistic cars
npm run dev    # starts on http://localhost:5050
```

## Environment Variables

See `.env.example`. `OPENAI_API_KEY` is optional — if omitted, the AI
explanation and chat endpoints automatically fall back to a rule-based
generator so the app is fully functional without any AI credits.

## API Reference

| Method | Route | Description |
|---|---|---|
| GET | `/api/cars` | List/filter cars (query params: make, fuelType, transmission, minPrice, maxPrice, minSafety, minMileage, seats, search, page, limit, sort) |
| GET | `/api/cars/meta/filters` | Distinct filter values for building the filter UI |
| GET | `/api/cars/:id` | Car detail + similar cars |
| POST | `/api/recommend` | Weighted AI recommendation engine — returns top 5 scored cars with AI explanations |
| POST | `/api/compare` | Compare 2-3 cars side by side with best-value highlighting |
| POST | `/api/chat` | Conversational assistant grounded in the real dataset |
| POST | `/api/shortlist` | Save a car (requires `x-user-id` header) |
| GET | `/api/shortlist` | List saved cars (requires `x-user-id` header) |
| DELETE | `/api/shortlist/:id` | Remove a saved car |
| POST | `/api/search-history` | Manually save a search |
| GET | `/api/search-history` | List recent searches (requires `x-user-id` header) |

## Scoring Engine

See `services/scoringService.js`. Weighted composite score:

- Budget Match — 25%
- Safety — 25%
- Mileage — 20%
- Purpose Match — 15%
- Reviews — 10%
- Features — 5%

Hard constraints (fuel type, transmission, seats, preferred brand) apply
a soft multiplicative penalty rather than excluding cars outright, so
users always see the closest available options even when nothing is a
perfect match.
