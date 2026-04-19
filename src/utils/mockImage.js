function encodeSvg(markup) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(markup)}`;
}

export function createMockProductImage({ name, sport, accent, symbol }) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540" role="img" aria-label="${name}">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <rect width="720" height="540" fill="url(#bg)" rx="36"/>
      <circle cx="565" cy="120" r="96" fill="${accent}" opacity="0.15"/>
      <circle cx="130" cy="434" r="116" fill="#0f2747" opacity="0.08"/>
      <rect x="112" y="96" width="496" height="348" rx="36" fill="white" />
      <text x="150" y="190" font-family="Arial, Helvetica, sans-serif" font-size="106" font-weight="700" fill="${accent}">${symbol}</text>
      <text x="150" y="286" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="700" fill="#0f172a">${name}</text>
      <text x="150" y="340" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#475569">${sport}</text>
      <rect x="150" y="376" width="180" height="14" rx="7" fill="#cbd5e1"/>
      <rect x="150" y="406" width="112" height="14" rx="7" fill="${accent}" opacity="0.55"/>
    </svg>
  `;

  return encodeSvg(svg);
}
