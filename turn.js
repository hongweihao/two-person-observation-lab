const names = ['top left', 'top right', 'bottom right', 'bottom left'];
let position = 0, rotation = 0, round = 0, answered = false;
const directions = [1, -1, -1, 1];
const options = [...document.querySelectorAll('[data-pos]')];
const output = document.querySelector('#result');
const next = document.querySelector('#next');
options.forEach(button => button.addEventListener('click', () => {
  if (answered) return;
  const step = directions[round % directions.length];
  position = (position + step + 4) % 4;
  rotation += step * 90;
  document.querySelector('#triangle').style.transform = 'rotate(' + rotation + 'deg)';
  document.querySelector('#diagramTitle').textContent = 'Right angle at ' + names[position];
  output.textContent = (Number(button.dataset.pos) === position ? 'Correct. ' : 'Look at the marker: ') + 'The right angle moved to the ' + names[position] + '.';
  answered = true; options.forEach(b => b.disabled = true); next.disabled = false;
}));
next.addEventListener('click', () => {
  if (!answered) return;
  round++; answered = false; next.disabled = true; options.forEach(b => b.disabled = false);
  const direction = directions[round % directions.length] === 1 ? 'clockwise' : 'counterclockwise';
  document.querySelector('#question').textContent = 'After one ' + direction + ' quarter turn?';
  output.textContent = 'Swap roles. Choose a corner to test the next prediction.';
  options[0].focus();
});
