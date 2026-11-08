import { CyclingRoute } from '../types';

export function downloadRouteGpx(route: CyclingRoute): void {
  // Generate valid GPX 1.1 format XML
  const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="VÉLOCE Performance Cycling - https://veloce-lab.com"
  xmlns="http://www.topografix.com/GPX/1/1"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${route.name}</name>
    <desc>${route.description} - Distance: ${route.distanceKm}km, Ascent: ${route.elevationGainM}m</desc>
    <time>${new Date().toISOString()}</time>
  </metadata>
  <trk>
    <name>${route.name}</name>
    <type>Cycling</type>
    <trkseg>
${route.elevationProfile
  .map((pt, idx) => {
    // Generate realistic relative coordinates along a simulated route track
    const lat = 45.0 + (idx * 0.015);
    const lon = 10.0 + (idx * 0.012);
    return `      <trkpt lat="${lat.toFixed(6)}" lon="${lon.toFixed(6)}">
        <ele>${pt.elevationM}</ele>
        <time>${new Date(Date.now() + idx * 300000).toISOString()}</time>
      </trkpt>`;
  })
  .join('\n')}
    </trkseg>
  </trk>
</gpx>`;

  const blob = new Blob([gpxContent], { type: 'application/gpx+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = route.gpxFilename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
