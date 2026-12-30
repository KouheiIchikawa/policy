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
;(() => {
  const q = (s) => document.querySelector(s),
    many = (s) => [...document.querySelectorAll(s)]
  const english = document.documentElement.lang === 'en',
    reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const dialog = q('#pv')
  const player = dialog.querySelector('video')
  q('#pv-open').onclick = () => {
    dialog.showModal()
    player.play().catch(() => {})
  }
  dialog.querySelector('button').onclick = () => dialog.close()
  dialog.onclose = () => {
    player.pause()
    player.currentTime = 0
  }
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close()
  }
  const song = q('.record audio')
  q('#watch-trailer').onclick = () => q('#pv-open').click()
  player.addEventListener('play', () => song.pause())
  song.onplay = () => song.closest('.record').classList.add('playing')
  song.onpause = () => song.closest('.record').classList.remove('playing')
  many('[data-quiz]').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        many('[data-quiz]').forEach((tab) =>
          tab.setAttribute('aria-pressed', tab === btn),
        )
        many('.puzzle').forEach((panel, j) => (panel.hidden = i !== j))
      }),
  )
  many('[data-good]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const panel = btn.closest('article'),
          good = btn.dataset.good === 'true'
        const slot = panel.querySelector('.missing')
        slot.replaceChildren(good ? btn.firstElementChild.cloneNode(true) : '?')
        panel.querySelector('output').textContent = good
          ? english
            ? 'Moccha! +1 point!'
            : 'モッチャ！ ＋１点！'
          : english
            ? 'Not quite. Try another card.'
            : '惜しい！ ほかの札も試してみよう。'
        pop(good ? slot : btn, 0)
      }),
  )
  const chapters = many('main section')
  const side = document.createElement('aside')
  side.className = 'aside-cast'
  side.setAttribute('aria-hidden', 'true')
  side.innerHTML = '<span></span><img alt="">'
  document.body.append(side)
  const sayings = english
    ? [
        'Time for tea!',
        'One more card…',
        'Which one?',
        'Next table!',
        'Your turn!',
        'Let’s play!',
        'Think ahead!',
        'Rolling!',
        'Listen!',
        'Take a peek!',
      ]
    : [
        'お茶にしよっ！',
        'あと１枚…',
        'どれかな？',
        '次の卓だ！',
        '次は君の番。',
        '勝負だ！',
        '読めるかな？',
        '本番だよ！',
        '聴いてみて！',
        'ちょっと裏話。',
      ]
  const asset = new URL('assets/', document.currentScript.src)
  const fly = (el, frames, duration = 620, delay = 0) => {
    if (!reduced.matches)
      el.animate(frames, {
        duration,
        delay,
        fill: 'backwards',
        easing: 'cubic-bezier(.17,.84,.24,1)',
      })
  }
  const pop = (el, i) =>
    fly(
      el,
      [
        { opacity: 0, transform: 'translateY(40px) rotate(-16deg) scale(.34)' },
        {
          opacity: 1,
          transform: 'translateY(-6px) rotate(4deg) scale(1.08)',
          offset: 0.72,
        },
        { transform: 'none' },
      ],
      550,
      i,
    )
  const actions = new Map()
  function cue(sel, fn) {
    many(sel).forEach((el) => actions.set(el, fn))
  }
  cue('.title', (el) => {
    const title = el.querySelector('small')
    if (!title.children.length) {
      const str = title.textContent
      title.setAttribute('aria-label', str)
      title.replaceChildren(
        ...Array.from(str, (c) => {
          const span = document.createElement('span')
          span.textContent = c === ' ' ? '\u00a0' : c
          return span
        }),
      )
    }
    ;[...title.children].forEach((c, i) => pop(c, i * 34))
    fly(
      el.querySelector('h2'),
      [{ clipPath: 'inset(0 50%)' }, { clipPath: 'inset(0 0)' }],
      500,
      210,
    )
  })
  cue('.story', (el) => {
    fly(
      el,
      [
        {
          transform: 'perspective(900px) rotateX(-40deg) scale(.75)',
          opacity: 0,
        },
        { transform: 'none', opacity: 1 },
      ],
      750,
    )
    ;[...el.children].forEach((v, i) =>
      fly(
        v,
        [
          { opacity: 0, translate: '0 18px' },
          { opacity: 1, translate: '0 0' },
        ],
        580,
        100 + i * 92,
      ),
    )
  })
  cue('.tutor img', (el) =>
    fly(el, [
      { translate: '-55% 20%', rotate: '-18deg', opacity: 0 },
      { translate: '0 0', rotate: '0deg', opacity: 1 },
    ]),
  )
  cue('.board', () =>
    many('#hand span').forEach((c, i) =>
      fly(
        c,
        [
          { translate: '-110px -35px', rotate: '-55deg', opacity: 0 },
          { translate: '0 0', rotate: '0deg', opacity: 1 },
        ],
        440,
        i * 64,
      ),
    ),
  )
  cue('.notes article', (el) =>
    pop(el, 90 * many('.notes article').indexOf(el)),
  )
  cue('.spot', (el) =>
    fly(
      el,
      [
        { opacity: 0, transform: 'perspective(800px) rotateY(-85deg)' },
        { opacity: 1, transform: 'none' },
      ],
      820,
    ),
  )
  cue('.portraits', (el) =>
    [...el.children].forEach((v, i) =>
      pop(v, ((i % 5) + Math.floor(i / 5)) * 65),
    ),
  )
  cue('.modes article', (el) => {
    const i = many('.modes article').indexOf(el)
    fly(
      el,
      [
        {
          translate: (i - 1) * 42 + 'px 65px',
          rotate: (i - 1) * 12 + 'deg',
          opacity: 0,
        },
        { translate: '0 0', rotate: '0deg', opacity: 1 },
      ],
      680,
      i * 88,
    )
    pop(el.querySelector('img'), 180 + i * 88)
  })
  cue('.stage-list', (el) =>
    [...el.children].forEach((item, i) => pop(item, i * 94)),
  )
  cue('.frames figure', (el) =>
    pop(el, 55 * many('.frames figure').indexOf(el)),
  )
  cue('.score', (el) => [...el.children].forEach((v, i) => pop(v, i * 90)))
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting && !e.target.dataset.played) {
          e.target.dataset.played = '1'
          actions.get(e.target)(e.target)
        }
        if (!e.isIntersecting && e.boundingClientRect.top > innerHeight * 0.8)
          delete e.target.dataset.played
      }),
    { rootMargin: '0px 0px -8% 0px' },
  )
  actions.forEach((_, el) => observer.observe(el))
  many('.portraits button').forEach((btn) =>
    btn.addEventListener('click', () => pop(q('.portrait'), 0)),
  )
  const rim = q('.rim'),
    hero = q('.hero'),
    leaves = many('.leaves img')
  let last = -2,
    scheduled = false
  function update() {
    scheduled = false
    const h = innerHeight,
      y = scrollY,
      rects = chapters.map((el) => el.getBoundingClientRect())
    const index = rects.findIndex((r) => r.top <= h * 0.6 && r.bottom > h * 0.6)
    const progress = y / Math.max(1, document.documentElement.scrollHeight - h)
    rim.style.setProperty('--progress', progress)
    if (index !== last) {
      last = index
      side.hidden = index < 0
      if (index >= 0) {
        side.querySelector('span').textContent = sayings[index]
        side.querySelector('img').src = new URL(
          'lead' + [0, 2, 4, 3, 1, 3, 2, 0, 9, 6][index] + '.webp',
          asset,
        )
        fly(side, [
          { opacity: 0, translate: '65% 24px', rotate: '14deg' },
          { opacity: 1, translate: '0 0', rotate: '0deg' },
        ])
      }
    }
    const d = reduced.matches ? 0 : Math.min(y, h)
    hero.style.setProperty('--drift', d * 0.22 + 'px')
    hero.style.setProperty('--lift', -d * 0.12 + 'px')
    leaves.forEach(
      (img, i) =>
        (img.style.transform = reduced.matches
          ? 'none'
          : 'translateX(' +
            Math.sin(y / 280 + i) * 38 +
            'px) rotate(' +
            y * (i % 2 ? 0.23 : -0.15) +
            'deg)'),
    )
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true
      requestAnimationFrame(update)
    }
  }
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  reduced.addEventListener('change', schedule)
  update()
})()
;(() => {
  if (document.documentElement.lang !== 'en') return
  const video = document.querySelector('#pv video')
  const captions = video.addTextTrack('subtitles', 'English', 'en')
  captions.mode = 'showing'
  for (const [a, b, line] of [
    [0, 1.45, 'One game after school!'],
    [1.55, 3.45, 'Seven cards. Draw, discard, match!'],
    [3.55, 5.95, 'One card to go… What are you waiting for?'],
    [6, 7.95, 'Is it safe to discard this one?'],
    [8, 9.95, 'Wait… Is that…?'],
    [10, 12.4, 'Just the card I wanted! Maron!'],
    [12.6, 16.7, 'Everyone in for one more round!'],
    [16.9, 20, 'After School Maron Tea · A four-player card game'],
  ])
    captions.addCue(new VTTCue(a, b, line))
})()
;(() => {
  const timings = [
    [0, 9, 16, 21, 28, 41],
    [0, 7, 23, 36, 40, 52],
    [0, 9, 24, 38, 50, 65],
    [0, 6, 14, 21, 34, 50],
  ]
  document.querySelectorAll('.flipbook').forEach((b, i) => {
    let timer
    b.onclick = async () => {
      const img = b.querySelector('img')
      await img.decode()
      clearTimeout(timer)
      b.classList.add('running')
      const start = performance.now()
      function advance() {
        const f = (performance.now() - start) * 0.03
        const j = timings[i].filter((k) => f >= k).length - 1
        img.style.transform =
          'translate(' +
          (-100 * (j % 3)) / 3 +
          '%,' +
          -50 * Math.floor(j / 3) +
          '%)'
        if (f < timings[i][5] + 22) timer = setTimeout(advance, 30)
        else {
          img.style.transform = ''
          b.classList.remove('running')
        }
      }
      advance()
    }
  })
})()
