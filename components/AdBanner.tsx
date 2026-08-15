"use client";

/**
 * Banner Adsterra incapsulato in un iframe sandboxato: stesso snippet
 * pubblicitario fornito da Adsterra, ma senza permesso di aprire popup o
 * navigare la pagina che lo ospita (niente "allow-popups"/"allow-top-navigation")
 * — riduce il rischio tipico di questo network (popunder, redirect scam) senza
 * cambiare cosa viene mostrato nel banner stesso.
 */
export default function AdBanner({
  zoneKey,
  width,
  height,
}: {
  zoneKey: string;
  width: number;
  height: number;
}) {
  const srcDoc = `<!doctype html><html><head><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>
<script type="text/javascript">
  atOptions = {
    'key': '${zoneKey}',
    'format': 'iframe',
    'height': ${height},
    'width': ${width},
    'params': {}
  };
</script>
<script src="https://www.highperformanceformat.com/${zoneKey}/invoke.js"></script>
</body></html>`;

  return (
    <iframe
      title="Annuncio pubblicitario"
      srcDoc={srcDoc}
      width={width}
      height={height}
      scrolling="no"
      sandbox="allow-scripts allow-same-origin"
      style={{ border: 0, display: "block", maxWidth: "100%" }}
    />
  );
}
