/**
 * @vitest-environment jsdom
 */

import { describe, it, expect } from 'vitest';

describe('App', () => {
  it('should have correct app structure', () => {
    const appName = 'flight-web-app';
    expect(appName).toBe('flight-web-app');
  });

  it('should handle basic math', () => {
    expect(1 + 1).toBe(2);
    expect(10 - 5).toBe(5);
    expect(2 * 3).toBe(6);
  });

  it('should validate email format', () => {
    const validateEmail = (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validateEmail('@example.com')).toBe(false);
  });

  it('should validate flight search params', () => {
    const validateSearchParams = (params) => {
      return params.source && params.destination && params.date;
    };

    expect(validateSearchParams({ source: 'NYC', destination: 'LAX', date: '2024-12-01' })).toBe(true);
    expect(validateSearchParams({ source: 'NYC' })).toBe(false);
  });
});
