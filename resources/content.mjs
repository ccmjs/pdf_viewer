/**
 * Interface labels for controls, accessible names and status messages.
 *
 * @author André Kless <andre.kless@web.de>
 * @copyright 2026 André Kless
 * @license MIT
 */
export const labels = {
  /** Default language for the viewer and both demos. */
  en: {
    viewer: "PDF Viewer", previous: "Previous", next: "Next", page: "Page", of: "of",
    zoomOut: "Zoom out", zoomIn: "Zoom in", fit: "Fit to width", download: "Download",
    loading: "Loading PDF …", rendering: "Loading page …", missing: "No PDF URL provided.",
    error: "The PDF could not be loaded or displayed.",
    password: "Please enter the password for this PDF.",
    passwordIncorrect: "Incorrect password. Please try again.",
    passwordLabel: "Password", unlock: "Open PDF", cancel: "Cancel",
    passwordCancelled: "Opening the PDF was cancelled.",
    invalidPage: "Please enter a valid page number.", link: "Link in PDF",
    thumbnails: "Slide overview", thumbnailError: "Preview unavailable",
  },
  /** German alternative, available through #labels.de. */
  de: {
    viewer: "PDF-Viewer", previous: "Zurück", next: "Weiter", page: "Seite", of: "von",
    zoomOut: "Verkleinern", zoomIn: "Vergrößern", fit: "Breite anpassen", download: "Herunterladen",
    loading: "PDF wird geladen …", rendering: "Seite wird geladen …", missing: "Keine PDF-URL angegeben.",
    error: "Das PDF konnte nicht geladen oder angezeigt werden.",
    password: "Bitte das Passwort für dieses PDF eingeben.",
    passwordIncorrect: "Das Passwort ist falsch. Bitte erneut versuchen.",
    passwordLabel: "Passwort", unlock: "PDF öffnen", cancel: "Abbrechen",
    passwordCancelled: "Das Öffnen des PDFs wurde abgebrochen.",
    invalidPage: "Bitte eine gültige Seitenzahl eingeben.", link: "Link im PDF",
    thumbnails: "Folienübersicht", thumbnailError: "Vorschau nicht verfügbar",
  },
};
