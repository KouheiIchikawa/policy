(() => {
  'use strict';

  const colors = { ink:'#193c4b', metal:'#b7c9cf', light:'#dce8eb', dark:'#74949f', teal:'#168a9a', amber:'#d96c30', red:'#d04f32' };
  const radians = Math.PI / 180;
  const sides = 24;

  function tube(faces, center, radius, thickness, axis, color, rotation = 0) {
    const rings = [-thickness / 2, thickness / 2].map(end => Array.from({length:sides}, (_, i) => {
      const angle = 2 * Math.PI * i / sides + rotation;
      const a = radius * Math.cos(angle), b = radius * Math.sin(angle);
      const point = axis === 'x' ? [end,a,b] : axis === 'y' ? [a,end,b] : [a,b,end];
      return point.map((value,index) => value + center[index]);
    }));
    faces.push([rings[0],color,.75],[rings[1],color,1.06]);
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      faces.push([[rings[0][i],rings[0][next],rings[1][next],rings[1][i]],color,.8 + .2 * Math.cos(i * 2 * Math.PI / sides)]);
    }
  }

  function draw(canvas, faces, lines, yaw, pitch, span) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const width = canvas.width, height = canvas.height;
    const sinX = Math.sin(pitch), cosX = Math.cos(pitch);
    const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
    const project = ([x,y,z]) => {
      const horizontal = x * cosY + z * sinY;
      const depth = z * cosY - x * sinY;
      const scale = width / span;
      return [width / 2 + horizontal * scale, height / 2 - (y * cosX - depth * sinX) * scale, y * sinX + depth * cosX];
    };
    const polygons = faces.map(([points,color,shade]) => ({points:points.map(project),color,shade}));
    polygons.sort((a,b) => a.points.reduce((sum,p) => sum + p[2], 0) / a.points.length -
      b.points.reduce((sum,p) => sum + p[2], 0) / b.points.length);
    ctx.clearRect(0,0,width,height);
    ctx.lineJoin = 'round';
    polygons.forEach(({points,color,shade}) => {
      ctx.beginPath();
      points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.fillStyle = shade < 1 ? 'rgba(15,43,55,' + (1-shade) + ')' : 'rgba(255,255,255,' + (shade-1) + ')';
      ctx.fill();
      ctx.strokeStyle = 'rgba(22,52,64,.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    lines.forEach(([from,to,color,width]) => {
      const [a,b] = [from,to].map(project);
      ctx.beginPath();
      ctx.moveTo(a[0],a[1]);
      ctx.lineTo(b[0],b[1]);
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.stroke();
    });
  }

  function engine(degrees) {
    const faces = [], lines = [];
    const angle = degrees * radians;
    const stroke = Math.min(3,Math.floor(degrees / 180));
    const endX = .57 * Math.sin(angle), endY = -1.23 + .57 * Math.cos(angle);
    const piston = endY + Math.sqrt(1.72 ** 2 - endX ** 2);
    const valve = Math.sin(Math.PI * ((degrees % 180) / 180)) * .24;

    tube(faces,[0,-1.23,-.22],.66,.24,'z',colors.dark,angle);
    tube(faces,[endX,endY,.02],.13,.32,'z',colors.teal);
    faces.push([[[-.09,piston,.13],[.09,piston,.13],[endX+.09,endY,.13],[endX-.09,endY,.13]],colors.metal,1]);
    tube(faces,[0,piston,.08],.48,.27,'y',colors.teal);
    tube(faces,[0,piston+.1,.08],.49,.048,'y',colors.ink);
    tube(faces,[0,1.58,.03],.63,.17,'y',colors.metal);
    for (const side of [-1,1]) {
      const x = side * .58;
      lines.push([[x,-.36,.43],[x,1.51,.43],colors.dark,2]);
      lines.push([[x,-.36,-.39],[x,1.51,-.39],colors.dark,2]);
    }
    for (const [x,open,color] of [[-.28,stroke===0,colors.teal],[.28,stroke===3,colors.amber]]) {
      const lift = open ? valve : 0;
      tube(faces,[x,1.7-lift,.16],.048,.54,'y',colors.dark);
      tube(faces,[x,1.46-lift,.16],.15,.055,'y',color);
    }
    if (degrees >= 360 && degrees < 420) {
      tube(faces,[0,1.28,.13],.13,.10,'y',colors.red);
    }
    return [faces,lines];
  }

  function clutch(mode, inputAngle, outputAngle) {
    const faces = [], lines = [];
    const gap = [.24,.17,.14][mode];
    tube(faces,[-1.34,0,0],.18,.82,'x',colors.amber);
    tube(faces,[1.34,0,0],.18,.82,'x',colors.teal);
    tube(faces,[-.94,0,0],.81,.13,'x',colors.dark);
    tube(faces,[.94 + (.24 * (2-mode)),0,0],.82,.14,'x',colors.light);
    for (let i = 0; i < 7; i++) {
      const input = i % 2 === 0;
      const x = (i - 3) * gap;
      const angle = input ? inputAngle : outputAngle;
      const radius = input ? .81 : .67;
      tube(faces,[x,0,0],radius,.14,'x',input ? colors.amber : colors.teal,angle);
      const center = [x,Math.cos(angle) * radius,Math.sin(angle) * radius];
      lines.push([[center[0]-.06,center[1],center[2]],[center[0]+.06,center[1],center[2]],colors.ink,5]);
    }
    return [faces,lines];
  }

  document.querySelectorAll('[data-mechanism]').forEach(panel => {
    const canvas = panel.querySelector('canvas');
    if (!canvas.getContext('2d')) return;
    const isEngine = panel.dataset.mechanism === 'engine';
    const angle = panel.querySelector('[data-angle]');
    const motion = panel.querySelector('[data-motion]');
    const position = panel.querySelector('[data-position]');
    const status = panel.querySelector('[data-status]');
    const steps = Array.from(panel.querySelectorAll('[data-step]'));
    let inputAngle = 0, outputAngle = 0;
    let degrees = 32, mode = 0, animation = 0, previous = 0;

    function render() {
      const [faces,lines] = isEngine ? engine(degrees) : clutch(mode,inputAngle,outputAngle);
      draw(canvas,faces,lines,Number(angle.value) * radians,.25,isEngine ? 6.3 : 5.6);
      const step = isEngine ? Math.min(3,Math.floor(degrees/180)) : mode;
      status.textContent = steps[step].dataset.step + (isEngine ? ' · ' + Math.round(degrees) + '°' : '');
      position.value = isEngine ? Math.round(degrees) : mode;
      position.setAttribute('aria-valuetext',status.textContent);
      steps.forEach((button,i) => button.setAttribute('aria-pressed',String(i===step)));
    }

    function tick(now) {
      const seconds = Math.min(.045,(now - (previous || now)) / 1000);
      previous = now;
      if (isEngine) degrees = (degrees + seconds * 115) % 720;
      else {
        inputAngle = (inputAngle + seconds * 2.7) % (Math.PI * 2);
        outputAngle = mode === 2 ? inputAngle : (outputAngle + seconds * (mode === 1 ? .85 : 0)) % (Math.PI * 2);
      }
      render();
      animation = requestAnimationFrame(tick);
    }

    function stop() {
      cancelAnimationFrame(animation);
      animation = 0;
      previous = 0;
      motion.textContent = motion.dataset.play;
      motion.setAttribute('aria-pressed','false');
    }

    function seek(value) {
      stop();
      if (isEngine) degrees = value;
      else {
        mode = value;
        if (mode === 2) outputAngle = inputAngle;
      }
      render();
    }

    angle.addEventListener('input',render);
    position.addEventListener('input',() => seek(Number(position.value)));
    steps.forEach(button => button.addEventListener('click',() => seek(Number(button.value))));
    motion.addEventListener('click',() => {
      if (animation) stop();
      else {
        motion.textContent = motion.dataset.pause;
        motion.setAttribute('aria-pressed','true');
        animation = requestAnimationFrame(tick);
      }
    });
    document.addEventListener('visibilitychange',() => { if (document.hidden) stop(); });
    panel.hidden = false;
    render();
  });
})();
