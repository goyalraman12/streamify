// Small helpers/constants shared by auth components.
// Keep non-component exports here so files that export React components
// remain Fast Refresh friendly.
export const getRedirectUrl = (): string => {
  return `${window.location.origin}/`;
};
