// Links from the website to Workspace.
// Both the home and login buttons point to the Workspace entry point.

const LOGIN = "https://workspace-staging.hidaniel.vn";
const HOME = "https://workspace-staging.hidaniel.vn";

export const danLoginHref: string | null = LOGIN ?? HOME;
export const danHomeHref: string | null = HOME ?? LOGIN;
