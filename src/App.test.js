import { getSEOConfig } from './seo/seoData';

test('provides unique SEO metadata for every public route', () => {
  const routes = [
    '/',
    '/aboutus',
    '/sarpanch',
    '/upsarpanch',
    '/sachiv',
    '/gallery',
    '/mrut-dakhala',
    '/janm-dakhala',
    '/vivah-dakhala',
    '/contact',
    '/team',
    '/devlopment',
    '/namuna',
  ];

  const configs = routes.map((route) => getSEOConfig(route));
  expect(configs.every(Boolean)).toBe(true);
  expect(new Set(configs.map((config) => config.title)).size).toBe(routes.length);
  expect(new Set(configs.map((config) => config.description)).size).toBe(routes.length);
});

test('does not index an unknown route', () => {
  expect(getSEOConfig('/not-a-real-page')).toBeNull();
});
