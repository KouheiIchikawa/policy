;(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)]
  const en = document.documentElement.lang === 'en',
    t = (j, e) => (en ? e : j)
  const menu = $('#hamb')
  function toggle(open) {
    menu.setAttribute('aria-expanded', open)
    $('#nav').classList.toggle('open', open)
  }
  menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true')
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) toggle(false)
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false)
  })
  for (const b of all('[data-visual]'))
    b.onclick = () => {
      $('.scene').classList.toggle('second', b.dataset.visual === '1')
      for (const v of all('[data-visual]'))
        v.setAttribute('aria-pressed', v === b)
    }
  for (const b of all('.portraits button'))
    b.onclick = () => {
      for (const v of all('.portraits button'))
        v.setAttribute('aria-pressed', v === b)
      $('.portrait').src = b.firstChild.src
      $('.spot h3').textContent = b.getAttribute('aria-label')
      $('.spot p').textContent = b.dataset.line
    }
  let rule = 0,
    phase = 0
  const symbols = [
    '四つ葉',
    '葉っぱ',
    'サボテン',
    '木',
    'バナナ',
    'レモン',
    'チーズ',
    'コーン',
    'ボール',
  ]
  const names = [
    'clover',
    'leaf',
    'cactus',
    'tree',
    'banana',
    'lemon',
    'cheese',
    'corn',
    'ball',
  ]
  function deal() {
    const hand = $('#hand')
    hand.replaceChildren()
    const values = [4, 4, 4, 5, 0, 6, 8]
    if (phase) values.push(4)
    const labels = values.map((v) => t(symbols[v], names[v]))
    hand.setAttribute('role', 'img')
    hand.setAttribute('aria-label', labels.join('、'))
    values.forEach((v, i) => {
      const card = document.createElement('span')
      card.style.setProperty('--x', ((v % 4) * 100) / 3 + '%')
      card.style.setProperty('--y', (Math.floor(v / 4) * 100) / 3 + '%')
      if (phase === 2 && v === 4) card.classList.add('match')
      if (i === 7) card.classList.add('last')
      hand.append(card)
    })
    $('#prompt').textContent =
      phase === 0
        ? t(
            'バナナが3枚。あと1枚で役がそろうよ！',
            'Three bananas. One more makes a set!',
          )
        : phase === 1
          ? rule
            ? t('秋本信夫がバナナを捨てた！', 'Nobuo discarded a banana!')
            : t('自分でバナナを引いた！', 'You drew a banana!')
          : rule
            ? t(
                'マロン！ あなたは＋1点、秋本信夫は−1点。',
                'Maron! You get +1. Nobuo gets −1.',
              )
            : t('モッチャ！ あなたに＋1点！', 'Moccha! You score +1!')
    $('#step').textContent =
      phase === 2
        ? t('もう一度', 'Play again')
        : phase === 0
          ? rule
            ? t('捨て札を見る', 'Check the discard')
            : t('1枚引く', 'Draw a card')
          : rule
            ? t('マロン！', 'Maron!')
            : t('モッチャ！', 'Moccha!')
  }
  all('[data-rule]').forEach(
    (b) =>
      (b.onclick = () => {
        rule = +b.dataset.rule
        phase = 0
        all('[data-rule]').forEach((e) =>
          e.setAttribute('aria-pressed', e === b),
        )
        deal()
      }),
  )
  $('#step').onclick = () => {
    phase = (phase + 1) % 3
    deal()
  }
  deal()
})()
