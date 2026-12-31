/* Everything that changes with a release.
   The download shows only when live is true AND file, version, size and sha256 are all filled in.
   The same details are also written into index.html, for browsers without script: change both. */
window.RELEASE = {
  live: true,
  file: 'https://github.com/makayi/onani-launcher/releases/download/v0.81/onani-launcher-0.81.apk', // address of the app file, ending in .apk
  version: '0.81',
  size: '3.6 MB',
  sha256: '6b5f699e188b96db615e8530eb9a6d2661e8eebc9238ed5243cce10c5ad6aedb', // the file's SHA-256 fingerprint, 64 characters
  video: 'media/tour.mp4',    // the real TV recording. Leave it empty and the whole part goes, with its small print
  poster: 'media/tour.jpg',   // a still from that recording, like media/tour.jpg
  contact: ''   // where questions go: an email address, or a web address starting with https://
};
