import 'dotenv/config';

const baseUrl = process.env.BASE_URL;

if (!baseUrl) {
  throw new Error('BASE_URL is required. Set it in the root .env file.');
}

const parsedBaseUrl = new URL(baseUrl);

if (parsedBaseUrl.protocol !== 'http:' && parsedBaseUrl.protocol !== 'https:') {
  throw new Error('BASE_URL must use the HTTP or HTTPS protocol.');
}

export const env = Object.freeze({
  baseUrl: parsedBaseUrl.toString(),
});
