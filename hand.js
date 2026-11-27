let turns = 0, hint = 0;
const orientation = ['上', '右', '下', '左'];
const hints = ['赤い線を説明する例：親指の付け根から、手首に向かって曲がる線です。', '緑の線を説明する例：小指の下から、手の中央へ向かいます。'];
const output = document.querySelector('#result');
document.querySelector('#rotate').addEventListener('click', () => {
  turns++;
  document.querySelector('#hand').style.transform = 'rotate(' + turns * 90 + 'deg)';
  const text = '指先は' + orientation[turns % 4] + '向きです。';
  document.querySelector('#handTitle').textContent = text + '赤い線は親指側、緑の線は小指側。';
  output.textContent = text + '同じ説明でもう一度、相手に探してもらいましょう。';
});
document.querySelector('#cue').addEventListener('click', () => {output.textContent = hints[hint % hints.length]; hint++;});
