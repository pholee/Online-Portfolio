// Files in public/ are served under the site's base path (/Online-Portfolio/).
// Turns a path relative to public/ into a URL that works in dev and once
// deployed.
export const asset = (path) => `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}${path}`;
