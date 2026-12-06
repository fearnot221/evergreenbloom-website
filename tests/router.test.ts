import { describe, expect, it } from 'vitest';
import { primaryNav } from '../src/app/nav';
import { sitePaths } from '../src/app/site-paths';

describe('router', () => {
  it('has a route for every primary navigation item', async () => {
    const { routes } = await import('../src/app/router');
    const paths = new Set(
      routes[0].children?.[0].children?.map((route) => (route.index ? '/' : `/${route.path}`)),
    );
    for (const item of primaryNav) expect(paths.has(item.to)).toBe(true);
    expect(paths.has('/*')).toBe(true);
  });

  it('publishes an entry file for every static route', async () => {
    const { routes } = await import('../src/app/router');
    for (const route of routes[0].children?.[0].children ?? []) {
      // Wildcard and parameter routes are served by 404.html or listed per item.
      if (route.path === '*' || route.path?.includes(':')) continue;
      expect(sitePaths).toContain(route.index ? '/' : `/${route.path}`);
    }
  });
});
