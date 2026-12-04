(function () {
  var loop = document.querySelector('.research-loop');
  if (!loop) return;
  var nodes = Array.from(loop.querySelectorAll('[data-research-stage]'));
  var panels = Array.from(loop.querySelectorAll('[data-stage-panel]'));
  var play = loop.querySelector('.research-play');
  var next = loop.querySelector('.research-next');
  var status = loop.querySelector('.research-status');
  var current = 0;
  var timer = null;
  function select(i) {
    current = (i + nodes.length) % nodes.length;
    loop.dataset.activeStage = nodes[current].dataset.researchStage;
    nodes.forEach(function (node, n) { node.classList.toggle('is-active', n === current); node.setAttribute('aria-pressed', n === current ? 'true' : 'false'); });
    panels.forEach(function (panel, n) { panel.hidden = n !== current; });
    status.textContent = nodes[current].querySelector('strong').textContent + ' selected';
  }
  function pause() { clearInterval(timer); timer = null; play.textContent = '▶ Play the loop'; play.setAttribute('aria-pressed', 'false'); }
  nodes.forEach(function (node, i) {
    node.addEventListener('click', function () { pause(); select(i); });
    node.addEventListener('keydown', function (event) {
      var target = event.key === 'Home' ? 0 : event.key === 'End' ? nodes.length - 1 : event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (i + 1) % nodes.length : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (i + nodes.length - 1) % nodes.length : -1;
      if (target < 0) return;
      event.preventDefault(); pause(); select(target); nodes[target].focus();
    });
  });
  play.addEventListener('click', function () { if (timer) { pause(); return; } select(current + 1); timer = setInterval(function () { if (!document.hidden && !loop.querySelector('.research-details').contains(document.activeElement)) select(current + 1); }, 4500); play.textContent = 'Ⅱ Pause the loop'; play.setAttribute('aria-pressed', 'true'); });
  next.addEventListener('click', function () { pause(); select(current + 1); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); });
  loop.querySelector('.research-controls').hidden = false;
  select(0);
}());
