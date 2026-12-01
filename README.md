# Shubham Joshi — Portfolio

Personal portfolio covering full stack engineering, data platforms, selected projects, experience, and contact information.

## Run locally

```sh
npm ci
npm start
```

## Production container

```sh
docker build -t shubham-portfolio .
docker run --rm -p 8080:80 shubham-portfolio
```

The Nginx container serves the production build and falls back to `index.html` for client-side routes such as `/about`, `/resume`, `/portfolios`, `/blogs`, and `/contact`.
