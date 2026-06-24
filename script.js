document.addEventListener('DOMContentLoaded',()=>{
  const grid = document.getElementById('menuGrid');
  const search = document.getElementById('search');

  // Click whole card to open link in new tab
  grid.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if(!card) return;
    const link = card.getAttribute('data-link');
    if(link) window.open(link,'_blank','noopener');
  });

  // Keyboard: Enter on card
  grid.addEventListener('keydown', e => {
    if(e.key === 'Enter'){
      const card = e.target.closest('.card');
      if(card){
        const link = card.getAttribute('data-link');
        if(link) window.open(link,'_blank','noopener');
      }
    }
  });

  // Simple search filter by name
  search.addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    const cards = Array.from(grid.querySelectorAll('.card'));
    cards.forEach(c=>{
      const name = c.querySelector('h3')?.textContent?.toLowerCase() || '';
      c.style.display = name.includes(q) ? '' : 'none';
    });
  });
  
  // IntersectionObserver to reveal cards with animation
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  },{threshold:0.12});
  Array.from(grid.querySelectorAll('.card')).forEach(c=>io.observe(c));

  // Add simple tilt effect on mouse move
  function enableTilt(card){
    const root = card;
    root.addEventListener('mousemove', (ev)=>{
      const rect = root.getBoundingClientRect();
      const x = (ev.clientX - rect.left) / rect.width - 0.5;
      const y = (ev.clientY - rect.top) / rect.height - 0.5;
      const rx = (+y) * 6; // rotateX
      const ry = (-x) * 8; // rotateY
      root.style.transform = `perspective(700px) translateZ(0) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    root.addEventListener('mouseleave', ()=>{
      root.style.transform = '';
    });
  }
  Array.from(grid.querySelectorAll('.card')).forEach(c=>enableTilt(c));

  // Ripple effect for .btn elements
  function createRipple(btn, x, y){
    const rect = btn.getBoundingClientRect();
    const circle = document.createElement('span');
    circle.className = 'ripple';
    const size = Math.max(rect.width, rect.height) * 1.2;
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = (x - rect.left - size/2) + 'px';
    circle.style.top = (y - rect.top - size/2) + 'px';
    btn.appendChild(circle);
    setTimeout(()=>{ circle.remove(); }, 700);
  }

  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.btn');
    if(!btn) return;
    createRipple(btn, e.clientX, e.clientY);
  });

  // keyboard activation ripple (centered)
  document.addEventListener('keydown', (e)=>{
    if(e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter'){
      const btn = document.activeElement?.closest?.('.btn') || (document.activeElement?.classList && document.activeElement.classList.contains('btn') ? document.activeElement : null);
      if(!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      createRipple(btn, cx, cy);
    }
  });
});
