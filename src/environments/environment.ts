/** Production build: the browser calls the Symfony API directly (CORS allowed by backend #81). */
export const environment = {
  production: true,
  apiUrl: 'http://localhost:8000',
};
