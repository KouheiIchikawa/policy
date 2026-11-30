(() => {
  'use strict';

  const ja = document.documentElement.lang === 'ja';
  const t = (jp, en) => ja ? jp : en;
  const $ = id => document.getElementById(id);
  const atlas = $('atlas');
  const chooser = $('prefecture');
  const output = $('prefecture-detail');
  const status = $('atlas-status');
  const dialog = $('spot-dialog');
  const mapFrame = $('spot-google-map');
  const svgNS = 'http://www.w3.org/2000/svg';
  const axes = t(['パワー','美しさ','フォルム','変化','土','量'], ['Impact','Beauty','Form','Variety','Ground','Scale']);

  function element(name, attrs = {}, children = []) {
    const node = document.createElement(name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    node.append(...children);
    return node;
  }

  function shape(name, attrs = {}) {
    const node = document.createElementNS(svgNS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function createMap(viewBox, label) {
    return shape('svg', {viewBox, role:'group', 'aria-label':label, class:'atlas-map'});
  }

  function radar(values) {
    const plot = shape('svg', {
      viewBox:'0 0 320 246', role:'img', class:'atlas-radar',
      'aria-label':axes.map((label, i) => label + ' ' + values[i] + '/5').join(' / ')
    });
    const point = (index, radius) => {
      const angle = index * Math.PI / 3 - Math.PI / 2;
      return [160 + radius * Math.cos(angle), 123 + radius * Math.sin(angle)];
    };
    const ring = scale => axes.map((_, i) => point(i, scale).join(',')).join(' ');
    for (let level = 1; level <= 5; level++) {
      plot.append(shape('polygon',{points:ring(level * 16),class:'atlas-ring'}));
    }
    axes.forEach((label,i) => {
      const [x,y] = point(i,80);
      const [tx,ty] = point(i,109);
      plot.append(shape('line',{x1:160,y1:123,x2:x,y2:y,class:'atlas-ring'}));
      const text = shape('text',{x:tx,y:ty,'text-anchor':'middle','dominant-baseline':'middle'});
      text.textContent = label + ' ' + values[i];
      plot.append(text);
    });
    plot.append(shape('polygon',{points:values.map((n,i) => point(i,n*16).join(',')).join(' '),class:'atlas-profile'}));
    values.forEach((value,index) => {
      const [cx,cy] = point(index,value*16);
      plot.append(shape('circle',{cx,cy,r:2.7,class:'radar-node'}));
    });
    return plot;
  }

  function spotPin(id, spot, index, radius) {
    const [longitude, latitude] = spot.point;
    const link = shape('a', {
      href:'#pref-' + id + '-spot-' + (index+1),
      class:'atlas-pin', 'aria-label':spot.name, 'aria-haspopup':'dialog'
    });
    const title = shape('title');
    title.textContent = spot.name;
    const center = {cx:longitude * .812, cy:-latitude};
    link.append(title,
      shape('circle',{...center,r:radius,class:'pin-hit','vector-effect':'non-scaling-stroke'}),
      shape('circle',{...center,r:radius,class:'atlas-marker','vector-effect':'non-scaling-stroke'}));
    return link;
  }

  function initialize(data) {
    const entries = Object.entries(data.prefectures).sort(([a],[b]) => a.localeCompare(b));
    const name = item => t(item.jp,item.en);
    const overview = createMap('104 -46 16 16.8',t('日本の都道府県','Prefectures of Japan'));
    const inset = shape('g',{transform:'translate(5 -11.5)'});
    const mapLinks = new Map();

    entries.forEach(([id,item]) => {
      chooser.append(element('option',{value:id},[name(item)]));
      const link = shape('a',{href:'#pref-' + id,class:'atlas-region','aria-label':name(item)});
      const title = shape('title');
      title.textContent = name(item);
      link.append(title,shape('path',{d:item.overview,'vector-effect':'non-scaling-stroke'}));
      if (id === '47') {
        const label = shape('text',{x:100.6,y:-26.8,class:'atlas-inset-label','aria-hidden':'true'});
        label.textContent = t('沖縄（別枠）','Okinawa inset');
        link.append(label);
        inset.append(link);
      } else {
        overview.append(link);
      }
      mapLinks.set(id,link);
    });
    overview.append(inset);
    atlas.append(overview);

    function renderPrefecture(id) {
      const item = data.prefectures[id];
      chooser.value = id;
      mapLinks.forEach((link,key) => {
        if (key === id) link.setAttribute('aria-current','true');
        else link.removeAttribute('aria-current');
      });
      const [x,y,x2,y2] = item.extent;
      const span = Math.max(x2-x,y2-y);
      const edge = Math.max(.12,span*.08);
      const map = createMap([x-edge,y-edge,x2-x+edge*2,y2-y+edge*2].join(' '),t(item.jp+'の桜名所',item.en+' cherry blossom sites'));
      map.append(shape('path',{d:item.shape,'vector-effect':'non-scaling-stroke'}));
      item.spots.forEach((spot,index) => map.append(spotPin(id,spot,index,span*.018)));
      output.replaceChildren(
        element('header',{class:'prefecture-heading'},[
          element('div',{class:'prefecture-heading-copy'},[
            element('h2',{id:'pref-' + id},[name(item)]),
            element('p',{class:'atlas-summary'},[item.spots.length + t('件の名所',' featured sites')])
          ]),
          element('img',{
            class:'prefecture-costume',
            src:atlas.dataset.costumes + id + '.webp',
            width:'508',height:'508',loading:'lazy',decoding:'async',
            alt:t(item.jp+'をイメージしたコスプレの男女ライダー','Two riders in costumes inspired by '+item.en)
          })
        ]),
        element('div',{class:'atlas-panel prefecture-map'},[map]));
      status.textContent = name(item) + ' · ' + item.spots.length + t('件',' sites');
    }

    function showSpot(id,index) {
      const item = data.prefectures[id];
      const spot = item?.spots[index-1];
      if (!spot) return;
      if (chooser.value !== id) renderPrefecture(id);
      const type = data.types[spot.type];
      $('spot-kicker').textContent = name(item) + ' / ' + t(type[0],type[1]);
      $('spot-name').textContent = spot.name;
      $('spot-address').textContent = spot.address;
      $('spot-description').textContent = spot.description ? t(...spot.description) : t(type[2],type[3]);
      $('spot-radar').replaceChildren(radar(spot.profile ?? type[4]));
      const [longitude,latitude] = spot.point;
      const embed = new URL('https://maps.google.com/maps');
      embed.search = new URLSearchParams({q:latitude+','+longitude,z:'15',hl:t('ja','en'),output:'embed'});
      mapFrame.title = 'Google Maps · ' + spot.name;
      mapFrame.src = embed.href;
      history.replaceState(null,'','#pref-' + id + '-spot-' + index);
      if (!dialog.open) dialog.showModal();
    }

    function choose(id,focus = false) {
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
      const link = event.target.closest('.atlas-region');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      choose(link.getAttribute('href').slice(6),event.detail === 0 || event.pointerType === 'touch');
    });

    output.addEventListener('click',event => {
      let pin = event.target.closest('.atlas-pin');
      if (!pin || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (event.target.classList.contains('pin-hit')) {
        let nearest = Infinity;
        const hits = document.elementsFromPoint(event.clientX,event.clientY);
        for (const hit of hits) {
          const candidate = hit.closest('.atlas-pin');
          if (!candidate || !output.contains(candidate)) continue;
          const rect = candidate.querySelector('.atlas-marker').getBoundingClientRect();
          const distance = (rect.left + rect.width / 2 - event.clientX) ** 2 +
            (rect.top + rect.height / 2 - event.clientY) ** 2;
          if (distance < nearest) {
            nearest = distance;
            pin = candidate;
          }
        }
      }
      const [,id,index] = pin.getAttribute('href').match(/^#pref-(\d{2})-spot-(\d+)$/);
      showSpot(id,Number(index));
    });
    chooser.addEventListener('change',() => choose(chooser.value));
    dialog.addEventListener('close',() => {
      mapFrame.removeAttribute('src');
      history.replaceState(null,'','#pref-' + chooser.value);
    });

    const target = location.hash.match(/^#pref-(\d{2})(?:-spot-(\d+))?$/);
    const id = data.prefectures[target?.[1]] ? target[1] : '01';
    renderPrefecture(id);
    status.setAttribute('data-ready','');
    chooser.disabled = false;
    if (target?.[2]) showSpot(id,Number(target[2]));
  }

  fetch(atlas.dataset.source).then(response => {
    if (!response.ok) throw new Error('Atlas data could not be loaded');
    return response.json();
  }).then(initialize).catch(() => {
    status.textContent = t('桜のデータを読み込めませんでした。','The atlas could not load.');
  });
})();
