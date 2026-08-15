"use client";

/**
 * Banner Adsterra incapsulato in un iframe sandboxato: stesso snippet
 * pubblicitario fornito da Adsterra. Permesso "allow-popups" per far
 * funzionare il click (apre in una nuova scheda, comportamento normale di
 * un banner), ma NIENTE "allow-top-navigation": l'annuncio non può mai
 * sostituire o portare via la pagina del locale, solo aprirne una nuova a
 * fianco. È il rischio vero da evitare con questo network (redirect che
 * dirotta l'intero sito), non l'apertura in nuova scheda al click.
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
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      style={{ border: 0, display: "block", maxWidth: "100%" }}
    />
  );
}
