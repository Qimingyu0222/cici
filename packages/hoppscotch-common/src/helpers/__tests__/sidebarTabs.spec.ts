import { describe, expect, it } from "vitest"

import { getRestSidebarTabIds } from "../sidebarTabs"

describe("getRestSidebarTabIds", () => {
  it("hides shared request cloud UI in local API tool mode", () => {
    expect(
      getRestSidebarTabIds({
        isLocalApiToolMode: true,
        isMockServerVisible: false,
      })
    ).not.toContain("share-request")
  })

  it("keeps shared request UI when cloud/account features are enabled", () => {
    expect(
      getRestSidebarTabIds({
        isLocalApiToolMode: false,
        isMockServerVisible: false,
      })
    ).toContain("share-request")
  })

  it("keeps mock server visibility independent from local API tool mode", () => {
    expect(
      getRestSidebarTabIds({
        isLocalApiToolMode: true,
        isMockServerVisible: true,
      })
    ).toContain("mock-servers")
  })
})
