/** Shared site origin. Set PUBLIC_SITE_URL to the owner-confirmed production URL before deployment. */
export const SITE_URL = (process.env.PUBLIC_SITE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
export const SITE_DOMAIN = new URL(SITE_URL).host;
