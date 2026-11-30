(() => {
  'use strict';

  const ja = document.documentElement.lang === 'ja';
  const t = (jp, en) => ja ? jp : en;
  const $ = id => document.getElementById(id);
  const atlas = $('atlas');
  const chooser = $('prefecture');
  const query = $('spot-search');
  const results = $('search-results');
  const output = $('prefecture-detail');
  const status = $('atlas-status');
  const svgNS = 'http://www.w3.org/2000/svg';
  const axes = t(['パワー','美しさ','フォルム','変化','土','量'], ['Impact','Beauty','Form','Variety','Ground','Locations']);

  function element(name, attrs = {}, children = []) {
    const node = document.createElement(name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    node.append(...children);
    return node;
  }

  function shape(name, attrs) {
    const node = document.createElementNS(svgNS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function createMap(viewBox, label) {
    return shape('svg', {viewBox, role:'img', 'aria-label':label, class:'atlas-map'});
  }

  function radar(values) {
    const plot = shape('svg', {
      viewBox:'0 0 304 246', role:'img', class:'atlas-radar',
      'aria-label':axes.map((label, i) => label + ' ' + values[i] + '/5').join(' / ')
    });
    const point = (index, radius) => {
      const angle = index * Math.PI / 3 - Math.PI / 2;
      return [152 + radius * Math.cos(angle), 123 + radius * Math.sin(angle)];
    };
    const ring = scale => axes.map((_, i) => point(i, scale).join(',')).join(' ');
    for (let level = 1; level <= 5; level++) {
      plot.append(shape('polygon',{points:ring(level * 16),class:'atlas-ring'}));
    }
    axes.forEach((label,i) => {
      const [x, y] = point(i, 80);
      plot.append(shape('line',{x1:152,y1:123,x2:x,y2:y,class:'atlas-ring'}));
      const [tx, ty] = point(i, 105);
      const text = shape('text',{x:tx,y:ty,'text-anchor':'middle','dominant-baseline':'middle'});
      text.textContent = label;
      plot.append(text);
    });
    plot.append(shape('polygon',{points:values.map((n,i) => point(i,n*16).join(',')).join(' '),class:'atlas-profile'}));
    return plot;
  }

  function marker(spot, radius) {
    const [longitude, latitude] = spot.point;
    return shape('circle', {cx:longitude * .812, cy:-latitude, r:radius, class:'atlas-marker', 'vector-effect':'non-scaling-stroke'});
  }

  function locationLink(spot) {
    const href = new URL('https://www.google.com/maps/search/');
    href.searchParams.set('api', '1');
    href.searchParams.set('query', spot.name + ' ' + spot.address);
    return element('a', {href:href.toString()}, [t('名所の地図を開く', 'Open location map') + ' ↗']);
  }

  function initialize(data) {
    const entries = Object.entries(data.prefectures).sort(([a],[b]) => a.localeCompare(b));
    const name = item => t(item.jp, item.en);
    entries.forEach(([id,item]) => chooser.append(element('option',{value:id},[name(item)])));
    const overview = createMap('104 -46 16 16.8', t('日本の都道府県。選択すると名所を表示します。','Japan prefecture map. Select a prefecture to see its sites.'));
    overview.setAttribute('role','group');
    const inset = shape('g',{transform:'translate(5 -11.5)'});
    const mapLinks = new Map();
    entries.forEach(([id,item]) => {
      const link = shape('a',{href:'#pref-' + id,'aria-label':name(item) + ' (' + item.spots.length + ')'});
      link.append(shape('path',{d:item.overview,'vector-effect':'non-scaling-stroke'}));
      (id === '47' ? inset : overview).append(link);
      mapLinks.set(id,link);
    });
    const mainlandPins = shape('g', {'aria-hidden':'true', class:'overview-pins'});
    const islandPins = shape('g', {'aria-hidden':'true', class:'overview-pins'});
    entries.forEach(([id,item]) => item.spots.forEach(spot => {
      (id === '47' ? islandPins : mainlandPins).append(marker(spot,.047));
    }));
    overview.append(mainlandPins);
    inset.append(islandPins);
    overview.append(inset);
    const insetLabel = shape('text',{x:105.6,y:-38.3,class:'atlas-inset-label'});
    insetLabel.textContent = t('沖縄（別枠）','Okinawa inset');
    overview.append(insetLabel);
    atlas.append(overview);

    function renderPrefecture(id) {
      const item = data.prefectures[id];
      if (!item) return;
      chooser.value = id;
      mapLinks.forEach((link,key) => {
        if (key === id) link.setAttribute('aria-current','true');
        else link.removeAttribute('aria-current');
      });
      const [x,y,x2,y2] = item.extent;
      const edge = Math.max(.12,Math.max(x2-x,y2-y)*.08);
      const map = createMap([x-edge,y-edge,x2-x+edge*2,y2-y+edge*2].join(' '),t(item.jp+'の桜名所',item.en+' cherry blossom sites'));
      map.setAttribute('role','group');
      map.append(shape('path',{d:item.shape,'vector-effect':'non-scaling-stroke'}));
      const counts = new Map();
      const values = [0,0,0,0,0];
      const cards = item.spots.map((spot, index) => {
        const spotId = 'pref-' + id + '-spot-' + (index+1);
        const pin = shape('a',{href:'#' + spotId, 'aria-label':spot.name});
        const pinTitle = shape('title',{});
        pinTitle.textContent = spot.name;
        pin.append(pinTitle,marker(spot,Math.max(x2-x,y2-y)*.018));
        map.append(pin);
        const type = data.types[spot.type];
        counts.set(spot.type,(counts.get(spot.type) || 0) + 1);
        type[4].forEach((n,i) => { values[i] += n; });
        return element('li',{class:'sakura-card',id:spotId},[
          element('p',{class:'eyebrow'},[t(type[0],type[1])]),
          element('h3',{lang:'ja'},[spot.name]),
          element('p',{class:'spot-reading',lang:'ja'},[spot.reading + ' · ' + spot.city]),
          element('p',{},[spot.description ? t(...spot.description) : t(type[2],type[3])]),
          element('p',{class:'spot-address',lang:'ja'},[spot.address]),
          element('div',{class:'spot-links'},[locationLink(spot), ...(spot.official ? [element('a',{href:spot.official},[t('公式案内','Official visitor information') + ' ↗'])] : [])])
        ]);
      });
      const scores = values.map(n => +(n / item.spots.length).toFixed(1));
      scores.push(+(5 * item.spots.length / Math.max(...entries.map(([,p]) => p.spots.length))).toFixed(1));
      const summary = [...counts].map(([key,count]) => t(data.types[key][0],data.types[key][1]) + ' × ' + count).join(t('、',', '));
      output.replaceChildren(
        element('header',{class:'prefecture-heading'},[
          element('div',{class:'prefecture-heading-copy'},[
            element('p',{class:'eyebrow'},[t('桜旅のコスプレ','Cherry blossom tour costumes')]),
            element('h2',{id:'pref-' + id},[name(item)]),
            element('p',{class:'atlas-summary'},[item.spots.length + t('件の名所 · ',' featured sites · ') + summary])
          ]),
          element('img',{
            class:'prefecture-costume',
            src:atlas.dataset.costumes + id + '.webp',
            width:'508', height:'508', loading:'lazy', decoding:'async',
            alt:t(item.jp + 'をイメージしたコスプレの男女ライダー', 'Two riders in costumes inspired by ' + item.en)
          })
        ]),
        element('div',{class:'atlas-details-grid'},[
          element('figure',{class:'atlas-panel'},[map,element('figcaption',{},[t('ピンクの点は名所の代表地点。押すと詳細へ。','Pink dots mark representative locations. Select one for details.')])]),
          element('figure',{class:'atlas-panel'},[radar(scores),element('figcaption',{},[t('景観タイプ別の編集目安（5段階）。「量」は掲載件数。','Editorial landscape profile out of 5. Locations reflects the number of featured sites.')])])
        ]),
        element('ul',{class:'sakura-list'},cards));
      status.textContent = name(item) + ' · ' + item.spots.length + t('件',' sites');
    }

    function choose(id, focus = false) {
      if (!data.prefectures[id]) return;
      renderPrefecture(id);
      history.replaceState(null,'','#pref-' + id);
      if (focus) {
        const header = output.querySelector('h2');
        header.tabIndex = -1;
        header.focus();
      }
    }

    overview.addEventListener('click',event => {
      const link = event.target.closest('a');
      if (!link) return;
      event.preventDefault();
      choose(link.getAttribute('href').slice(6),true);
    });
    chooser.addEventListener('change',() => choose(chooser.value));
    query.addEventListener('input',() => {
      const value = query.value.trim().normalize('NFKC').toLowerCase();
      if (!value) {
        results.replaceChildren();
        return;
      }
      const matches = [];
      entries.forEach(([id,prefecture]) => {
        prefecture.spots.forEach(spot => {
          const haystack = [prefecture.jp,prefecture.en,spot.name,spot.reading,spot.city,spot.address].join(' ').normalize('NFKC').toLowerCase();
          if (haystack.includes(value)) matches.push([id,prefecture,spot]);
        });
      });
      results.replaceChildren(element('p',{},[matches.length + t('件の検索結果',' results')]),
        element('ul',{},matches.map(([id,prefecture,spot]) => {
          const button = element('button',{type:'button',lang:'ja'},[spot.name + ' · ' + name(prefecture)]);
          button.addEventListener('click',() => choose(id,true));
          return element('li',{},[button,locationLink(spot)]);
        })));
    });
    const requested = location.hash.match(/^#pref-(\d{2})(?:-spot-\d+)?$/)?.[1];
    renderPrefecture(data.prefectures[requested] ? requested : '01');
    if (requested && location.hash.includes('-spot-')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    chooser.disabled = false;
    query.disabled = false;
  }

  fetch(atlas.dataset.source).then(response => {
    if (!response.ok) throw new Error('Atlas data could not be loaded');
    return response.json();
  }).then(initialize).catch(() => {
    status.textContent = t('桜のデータを読み込めませんでした。ページ下の出典から一覧を確認できます。','The atlas could not load. Use the source list at the bottom of the page.');
  });
})();
