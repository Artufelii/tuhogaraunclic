# Tu Hogar a Un Clic

Real estate platform for buying, selling and renting properties: public listings with map and search, plus an admin panel to publish properties and manage client inquiries.

**Live demo:** [arturoalvarez.servehalflife.com:8081](http://arturoalvarez.servehalflife.com:8081/)

## Stack

- **React 17** (Create React App) — public site and admin panel
- **Node.js + Express** — REST API
- **MongoDB + Mongoose** — properties, clients and admins
- **JWT + bcrypt** — admin authentication
- **Cloudinary** — property images
- **Nodemailer + MJML** — contact emails
- **Google Maps API** — address geocoding

## Features

- Property grid with detail pages by slug, price, type and status.
- Admin login and protected routes for publishing properties.
- Property creation with image upload and address fields.
- Contact form that emails the agency with the client's message.
- Geocoding of addresses to show them on a map.

## Project structure

```text
src/                React client (screens, components, routers, helpers)
api/                Express server
  index.js          App setup, MongoDB connection, static build serving
  routes/           auth, properties and clients
  models/           Admin, Propiedades, Clientes
  middlewares/      JWT authentication
public/uploads/     Uploaded images
```

## Environment variables

Copy `.env.example` to `.env` and fill in your own values:

| Variable | Description |
|---|---|
| `PORT` | API port (defaults to 4000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify admin tokens |
| `CLOUD_NAME`, `API_KEY`, `API_SECRET` | Cloudinary credentials |
| `MAIL`, `PASSWORD` | SMTP credentials for the contact form |
| `REACT_APP_URL` | API base URL used by the client |
| `REACT_APP_API_KEY` | Google Maps API key |
| `CORS_ORIGIN` | Allowed origin (defaults to the production domain) |

## Run locally

Requirements: Node.js and a MongoDB database.

```bash
yarn install
cp .env.example .env   # then edit the values

# Terminal 1: API on :4000
yarn serve

# Terminal 2: React dev server on :3000
yarn dev
```

Set `REACT_APP_URL=http://localhost:4000` and `CORS_ORIGIN=http://localhost:3000` for local development.

## Build

```bash
yarn build
yarn start
```

The Express server serves the compiled client from `build/`, so a single process runs the API and the site.
