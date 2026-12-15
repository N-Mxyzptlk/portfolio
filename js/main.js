// Certificate viewer: opens a thumbnail full size in a dialog
{
  const lb = document.getElementById('lb');
  const im = document.getElementById('lbimg');
  const cap = document.getElementById('lbcap');
  const open = (b) => {
    const i = b.querySelector('img');
    im.src = i.src; im.alt = i.alt; cap.textContent = b.dataset.cap || '';
    try { lb.showModal(); } catch (e) { lb.setAttribute('open', ''); }
  };
  const close = () => { try { lb.close(); } catch (e) { lb.removeAttribute('open'); } };
  document.querySelectorAll('.thumb').forEach((b) => b.addEventListener('click', () => open(b)));
  document.getElementById('lbx').addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
}
