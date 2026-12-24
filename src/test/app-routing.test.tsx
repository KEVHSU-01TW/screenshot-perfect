import { matchRoutes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { routeObjects } from "@/routes";

// Match routes without rendering: rendering would run useSession()'s network
// fetch, which the test run has no server for, and jsdom never loads the
// stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const matches = matchRoutes(routeObjects, "/");

    expect(matches).not.toBeNull();
    const last = matches?.at(-1);
    // The catch-all NotFound route is path "*"; any other matched path means
    // a real page handled this URL.
    expect(last?.route.path).not.toBe("*");
  });
});
