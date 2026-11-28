/* Original line icons of supply chain equipment, drawn by us (SVG, no outside files). window.SCMEquip(name, size) returns an <svg> element. */
'use strict';
(function () {
const P = {
 container: '<rect x="6" y="20" width="52" height="28" rx="2"/><path d="M14 25v18M22 25v18M30 25v18M38 25v18M46 25v18M54 25v18" class="ac"/><path d="M6 20h52M6 48h52"/><path d="M10 52h8M46 52h8"/>',
 truck: '<rect x="3" y="16" width="35" height="27" rx="2"/><path d="M38 24h12l9 10v9H38z"/><path d="M45 27v7h10" class="ac"/><circle cx="14" cy="46" r="5"/><circle cx="30" cy="46" r="5"/><circle cx="51" cy="46" r="5"/><path d="M3 43h6M19 43h6M35 43h11"/>',
 ship: '<path d="M4 38h56l-8 13H13z"/><rect x="10" y="28" width="9" height="10" class="ac"/><rect x="20" y="28" width="9" height="10"/><rect x="30" y="28" width="9" height="10" class="ac"/><rect x="40" y="22" width="9" height="16"/><path d="M44 22v-6h5v6M3 58c5 0 5-3 10-3s5 3 10 3 5-3 10-3 5 3 10 3 5-3 10-3 5 3 10 3"/>',
 plane: '<path d="M30 6c2-2 4-2 4 0v16l24 14v5L34 34v14l7 5v4l-9-3-9 3v-4l7-5V34L6 41v-5l24-14z"/><path d="M32 8v10" class="ac"/>',
 forklift: '<path d="M40 8v42M44 14v36"/><path d="M44 46h14M44 38h14" class="ac"/><path d="M6 34h28V22H22l-6 12"/><rect x="6" y="34" width="30" height="12"/><circle cx="14" cy="50" r="5"/><circle cx="32" cy="50" r="5"/><path d="M36 28h4"/>',
 crane: '<path d="M10 56V14l8-6h38"/><path d="M56 8v4M18 8v48M10 30h8M10 42h8"/><path d="M10 14h46"/><path d="M42 14v14" class="ac"/><rect x="34" y="28" width="16" height="9" class="ac"/><path d="M4 58h56"/><path d="M38 14l4 4 4-4"/>',
 pallet: '<rect x="8" y="14" width="22" height="16" class="ac"/><rect x="34" y="14" width="22" height="16"/><rect x="21" y="32" width="22" height="14" class="ac"/><path d="M6 48h52v5H6zM12 53v4M32 53v4M52 53v4"/>',
 racks: '<path d="M6 8v50M58 8v50M32 8v50M6 8h52M6 26h52M6 44h52M6 58h52"/><rect x="10" y="12" width="9" height="10" class="ac"/><rect x="38" y="12" width="14" height="10"/><rect x="10" y="30" width="16" height="10"/><rect x="36" y="31" width="8" height="9" class="ac"/><rect x="12" y="48" width="12" height="8"/><rect x="38" y="48" width="14" height="8" class="ac"/>',
 warehouse: '<path d="M4 26L32 8l28 18v30H4z"/><rect x="14" y="30" width="36" height="26"/><path d="M14 38h36M14 46h36" class="ac"/><path d="M32 30v26"/>',
 globe: '<circle cx="32" cy="32" r="24"/><path d="M8 32h48M32 8c-10 10-10 38 0 48M32 8c10 10 10 38 0 48" class="ac"/>',
 book: '<path d="M8 12c8-3 17-3 24 3 7-6 16-6 24-3v38c-8-3-17-3-24 3-7-6-16-6-24-3z"/><path d="M32 15v38" class="ac"/>'
};
function make(name, size) {
  const svg = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.container) + '</svg>', 'image/svg+xml').documentElement;
  const s = document.importNode(svg, true); s.setAttribute('width', size || 48); s.setAttribute('height', size || 48); s.classList.add('equip');
  return s;
}
window.SCMEquip = make; window.SCMEquipNames = Object.keys(P);
})();
