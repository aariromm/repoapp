export const formosaLogoSVG = `
<svg width="100" height="130" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
  <!-- Círculo exterior -->
  <circle cx="50" cy="65" r="32" fill="none" stroke="black" stroke-width="1.5"/>

  <!-- Texto superior curvo PROVINCIA DE FORMOSA -->
  <path id="topCurve" d="M 18,65 A 32,32 0 0,1 82,65" fill="none"/>
  <text font-family="Arial" font-size="6" font-weight="bold" fill="black">
    <textPath href="#topCurve" startOffset="50%" text-anchor="middle">
      PROVINCIA DE FORMOSA
    </textPath>
  </text>

  <!-- Edificio/Monumento central -->
  <g transform="translate(50, 60)">
    <!-- Base del monumento -->
    <rect x="-8" y="0" width="16" height="4" fill="black"/>
    <!-- Cuerpo principal -->
    <rect x="-6" y="-8" width="12" height="8" fill="black"/>
    <!-- Techo/cúpula -->
    <ellipse cx="0" cy="-10" rx="7" ry="3" fill="black"/>
    <!-- Detalles de ventanas -->
    <rect x="-4" y="-6" width="2" height="3" fill="white"/>
    <rect x="2" y="-6" width="2" height="3" fill="white"/>
  </g>

  <!-- Círculo interior -->
  <circle cx="50" cy="65" r="26" fill="none" stroke="black" stroke-width="1"/>

  <!-- Texto inferior curvo -->
  <path id="bottomCurve" d="M 82,65 A 32,32 0 0,1 18,65" fill="none"/>
  <text font-family="Arial" font-size="6" font-weight="bold" fill="black">
    <textPath href="#bottomCurve" startOffset="50%" text-anchor="middle">
      MINISTERIO DE COORDINACION Y PLANIFICACION
    </textPath>
  </text>
</svg>
`;

export function getFormosaLogoDataURL(): string {
  const svg = formosaLogoSVG;
  const base64 = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${base64}`;
}
