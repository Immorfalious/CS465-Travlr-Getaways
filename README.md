# Travlr Getaways

This is my travel website project from CS 465: Full Stack Development I at SNHU. It brings together a public travel site, a REST API, a MongoDB database, and an Angular admin app for managing trips.

Visitors can browse trip information, while an admin can sign in and add, edit, or delete trips. Working on this helped me get more comfortable connecting the front end to the server and keeping the data consistent between both sides.

## Built with

Node.js, Express, Handlebars, MongoDB, Mongoose, Angular, and TypeScript. The API uses JSON Web Tokens for admin authentication.

## Where things are

| Folder | What's inside |
| --- | --- |
| `app_server/` | Public site routes, controllers, and Handlebars views |
| `app_api/` | API routes, database models, and authentication |
| `app_admin/` | Angular admin app |
| `public/` | Styles, images, and static pages |
| `scripts/` | Sample trip data setup |

## Running it locally

You'll need Node.js and a running MongoDB instance. The admin app uses Angular 17, so use a Node version that works with that version of Angular.

From the project folder:

```sh
npm ci
```

Copy `.env.example` to `.env`, then replace `JWT_SECRET` and `ADMIN_SETUP_KEY` with your own long, random values. Keep `.env` out of Git. Load those variables into your terminal environment before starting the server or seeding the database. The app does not automatically load `.env` files.

To add the sample trips and start the server:

```sh
npm run seed
npm start
```

The public site runs at `http://localhost:3000`. In another terminal, start the admin app:

```sh
cd app_admin
npm ci
npm start
```

Open `http://localhost:4200` for the admin app. These are local setup instructions; this repository does not include a hosted demo.

## Portfolio notes

I'm keeping this project as the starting point for my CS 499 capstone work. The planned improvements include code organization, input validation, and testing. Those changes are still separate from this version.

Dependency folders and build caches are left out of the repository. Both lockfiles are included so the project dependencies can be installed again.

