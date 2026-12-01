/** Opens the cookie banner from anywhere (the footer's "Cookie settings" link). */
export const OPEN_COOKIE_SETTINGS = "ml:cookie-settings";

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
