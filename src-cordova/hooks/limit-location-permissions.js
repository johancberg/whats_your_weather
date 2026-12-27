// cordova-plugin-geolocation always declares ACCESS_FINE_LOCATION and a GPS
// requirement, and `cordova prepare` re-adds them whenever they are edited.
// This runs after every prepare and leaves exactly one entry of each.
const fs = require('fs');
const path = require('path');

const ENTRIES = [
  {
    name: 'android.permission.ACCESS_FINE_LOCATION',
    // Only needed on API <= 31, because of a WebView bug:
    // https://bugs.chromium.org/p/chromium/issues/detail?id=1269362
    xml: '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" android:maxSdkVersion="31" />',
  },
  {
    name: 'android.hardware.location.gps',
    xml: '<uses-feature android:name="android.hardware.location.gps" android:required="false" />',
  },
];

module.exports = (context) => {
  const manifestPath = path.join(
    context.opts.projectRoot,
    'platforms/android/app/src/main/AndroidManifest.xml'
  );
  if (!fs.existsSync(manifestPath)) return;

  let manifest = fs.readFileSync(manifestPath, 'utf8');
  for (const { name, xml } of ENTRIES) {
    const existing = new RegExp(
      `[ \\t]*<uses-(?:permission|feature)\\b[^>]*"${name.replace(/\./g, '\\.')}"[^>]*/>\\r?\\n?`,
      'g'
    );
    manifest = manifest
      .replace(existing, '')
      .replace('</manifest>', `    ${xml}\n</manifest>`);
  }
  fs.writeFileSync(manifestPath, manifest);
};
