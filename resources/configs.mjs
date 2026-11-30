/**
 * English demo configurations loaded with ccm.load("./resources/configs.mjs#demo")
 * or #protectedDemo. Both inherit the English labels from the component.
 * ././ resource prefixes are replaced by absolute URLs during ccmjs versioning.
 */
export const demo = {
  pdf: "././resources/demo.pdf",
  thumbnailsOpen: true,
  filename: "demo.pdf",
};

/**
 * Password: viewer-test. The omitted password uses the component's empty default.
 * Uncomment password below to bypass the prompt. To test the prompt on every visit,
 * also set rememberPassword: false; otherwise a successful entry is reused in this tab.
 */
export const protectedDemo = {
  ...demo,
  pdf: "././resources/protected.pdf",
  // password: "viewer-test",
  filename: "protected.pdf",
};
