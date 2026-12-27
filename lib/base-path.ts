/** Set only in the GitHub Pages preview, which lives in a subfolder. Links get it from Next.js; files in public/ do not. */
export const basePath = process.env.BASE_PATH ?? '';

export const withBasePath = (path: string) => (/^\/(?!\/)/.test(path) ? basePath + path : path);
