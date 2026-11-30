# Changelog

## 2.0.0

### Breaking changes and migration

- **Framework** — PDF Viewer now uses ccmjs 29.1.0. In pages that start the viewer,
  update the framework script from `ccm-28.0.0.min.js` to `ccm-29.1.0.min.js`.
  If you load it from a CDN with SRI, update the script URL and its integrity hash together.
- **Custom styles** — Change selectors that target the former `.pdf-viewer`
  section to target `.root` inside the viewer's shadow root. For embeds using
  `root: false`, scope those selectors to `[data-ccm-component="pdf_viewer"] > .root`.
- **Language** — The viewer now defaults to English. To keep the German interface
  in a local installation, set `labels: ["ccm.load", "./resources/content.mjs#labels.de"]`.
  For a CDN embed, use the absolute URL of `resources/content.mjs#labels.de` from
  the same viewer release. Partial label overrides inherit the remaining English strings.

### Changed

- The toolbar groups page and zoom controls beside the ccmjs tile logo. The
  overview highlights the current thumbnail and its page number in ccmjs blue.

## 1.1.0

### Added

- A slide overview with clickable thumbnails, a current-page indicator and
  on-demand rendering. Use `thumbnails` to enable it and `thumbnailsOpen` to
  expand it when the viewer starts.

## 1.0.0

### Added

- Initial release with page navigation, zoom, password-protected PDFs and
  configurable links, text selection and downloads.
