/* Everything that changes with a release. Nothing else on the page needs editing.
   The download stays "coming soon" until live is true AND file, code, version, size and sha256 are all filled in. */
window.RELEASE = {
  live: false,
  file: '',     // address of the app file, ending in .apk
  code: '',     // the number people type in Downloader
  version: '',  // like 1.0
  size: '',     // like 12 MB
  sha256: '',   // the file's SHA-256 fingerprint, 64 characters
  video: 'media/tour.mp4',    // the real TV recording. Leave it empty and the whole part goes, with its small print
  poster: 'media/tour.jpg',   // a still from that recording, like media/tour.jpg
  contact: ''   // where questions go: an email address, or a web address starting with https://
};
