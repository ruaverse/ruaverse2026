// RuaVerse 페이지 동작: 대화 장면 전환, 별자리, 갤러리 넘기기
{
  // 대화 장면 전환
  const sc = document.getElementById('scenes');
  const logs = document.querySelectorAll('.log[data-scene]');
  sc.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    logs.forEach(l => { l.hidden = l.dataset.scene !== b.dataset.i; });
    sc.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });

  // 별자리: 별과 선은 _data/world.yml 위치를 읽어 그림
  const sky = document.getElementById('sky');
  const words = [...sky.querySelectorAll('.w')].map(w => ({ x: +w.dataset.x, y: +w.dataset.y, c: w.dataset.c }));
  let stars = '';
  for (let i = 0; i < 70; i++) {
    const x = (i * 37.7) % 100, y = (i * 61.3) % 100, r = ((i * 7) % 3) * 0.25 + 0.35;
    stars += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.35 + ((i * 13) % 5) / 10}"/>`;
  }
  const lines = words.slice(1).map((w, i) => `<line x1="${words[i].x}" y1="${words[i].y}" x2="${w.x}" y2="${w.y}" stroke="${w.c}" stroke-width=".35" stroke-dasharray="1.2 1"/>`).join('');
  const dots = words.map(w => `<circle cx="${w.x}" cy="${w.y}" r="1.4" fill="${w.c}"/><circle cx="${w.x}" cy="${w.y}" r="3" fill="${w.c}" opacity=".18"/>`).join('');
  sky.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${stars}${lines}${dots}</svg>`);

  // 갤러리 넘기기
  const g = document.getElementById('gal');
  const step = d => { const w = g.querySelector('figure').offsetWidth + 18; g.scrollBy({ left: d * w, behavior: 'smooth' }); };
  document.getElementById('prev').addEventListener('click', () => step(-1));
  document.getElementById('next').addEventListener('click', () => step(1));
  g.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
}
