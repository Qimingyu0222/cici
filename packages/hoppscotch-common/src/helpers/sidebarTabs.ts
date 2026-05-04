export type RestSidebarTabId =
  | "history"
  | "collections"
  | "env"
  | "share-request"
  | "codegen"
  | "mock-servers"

type RestSidebarTabOptions = {
  isLocalApiToolMode: boolean
  isMockServerVisible: boolean
}

export const getRestSidebarTabIds = ({
  isLocalApiToolMode,
  isMockServerVisible,
}: RestSidebarTabOptions): RestSidebarTabId[] => {
  const tabs: RestSidebarTabId[] = ["collections", "env", "history"]

  if (!isLocalApiToolMode) tabs.push("share-request")

  tabs.push("codegen")

  if (isMockServerVisible) tabs.push("mock-servers")

  return tabs
}
