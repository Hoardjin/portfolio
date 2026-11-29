/* Local SVG is visible until the Devicon glyph and font are confirmed. */
(function () {
  async function restoreIcons() {
    if (!document.fonts) return;
    for (const icon of document.querySelectorAll('.hybrid-devicon')) {
      const fallback = icon.nextElementSibling;
      try {
        const style = getComputedStyle(icon, '::before');
        const content = style.content;
        if (!content || content === 'none' || content === 'normal' || content === '""') continue;
        const family = style.fontFamily;
        if (!/devicon/i.test(family)) continue;
        const faces = await document.fonts.load('42px ' + family, content.slice(1,-1));
        if (!faces.length || !faces.some(face => face.status === 'loaded')) continue;
        icon.hidden = false;
        fallback.hidden = true;
      } catch (_) { /* keep the local SVG */ }
    }
  }
  window.addEventListener('load', restoreIcons, {once:true});
})();
