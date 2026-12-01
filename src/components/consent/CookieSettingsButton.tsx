"use client";

import { openCookieSettings } from "./events";

/** Footer link that reopens the cookie banner so visitors can change their choice. */
export function CookieSettingsButton() {
  return (
    <button type="button" className="cookie-link" data-no-track onClick={openCookieSettings}>
      Cookie settings
    </button>
  );
}
