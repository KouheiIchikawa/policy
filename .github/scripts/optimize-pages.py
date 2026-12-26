"""Optimize only the staged Pages copy. Never rewrite artwork in the checkout."""
from io import BytesIO
from pathlib import Path
import re
from hashlib import sha256
from PIL import Image, ImageChops, ImageStat

out = Path('_site')
if not out.is_dir() or out.is_symlink() or out.resolve().parent != Path.cwd():
    raise RuntimeError('Expected a local _site staging directory')


def size(root):
    return sum(p.stat().st_size for p in root.rglob('*') if p.is_file())


def encode(path, image, quality=None, **options):
    buf = BytesIO()
    if quality:
        image.save(buf, 'WEBP', quality=quality, method=5, **options)
    else:
        image.save(buf, 'PNG', optimize=True)
    data = buf.getvalue()
    check = Image.open(BytesIO(data)).convert('RGBA')
    diff = ImageChops.difference(image.convert('RGBA'), check)
    if diff.getchannel('A').getbbox():
        raise ValueError(f'Alpha changed: {path}')
    # Compare visible pixels only, including semi-transparent edges.
    if quality and max(ImageStat.Stat(diff, check.getchannel('A')).rms[:3]) > 8:
        print('Retaining high-detail original', path)
        return False
    if len(data) >= path.stat().st_size:
        return False
    target = path.with_suffix('.webp') if quality else path
    if target != path and target.exists():
        raise FileExistsError(target)
    target.write_bytes(data)
    return True


def thumbnail(path, width):
    im = Image.open(path)
    im.thumbnail((width, width), Image.Resampling.LANCZOS)
    encode(path, im)


def optimize(site):
    root = out / site
    before = size(root)
    text = {p: p.read_bytes() for p in root.rglob('*')
            if p.suffix in ('.css', '.js', '.html', '.json', '.webmanifest', '.xml', '.svg')}
    changes = {}
    if site == 'Shinso_Gakuen':
        # Unused exports and guide constants eliminated by the current Vite build.
        # A reference in any shipped document keeps the file.
        for rel in ('favicon/favicon-source.png', 'favicon/favicon-source-square.png',
                    'coming-soon-icon.png', 'book/coming-soon-volume.png',
                    'guide-cube/guide-chibi-miu.png', 'guide-cube/guide-middle-layer.png',
                    'guide-cube/guide-white-cross.png', 'guide-cube/guide-yellow-finish.png'):
            p = root / 'assets' / rel
            if p.exists() and not any(p.name.encode() in data for data in text.values()):
                p.unlink()
        for folder in ('characterScreen', 'keyvisual', 'guide-cube', 'app', 'book', ''):
            for p in (root / 'assets' / folder).glob('*.png'):
                if p.stat().st_size > 250000:
                    changes[p] = 91
    elif site == 'Ei-Oh-Den':
        thumbnail(root / 'images/favicon.png', 192)
        thumbnail(root / 'images/icon_original.png', 512)
        for name in ('ahiru_ninja','choucho_ninja','Equipped','LINE','nankatukaitai001','shuugou','YokoyamaRetsuma'):
            changes[root / 'images' / (name+'.png')] = 91
    elif site == 'pocketPatrol':
        changes[root / 'assets/chibi/nova-sera-guide.png'] = 91
        for name in ('white-rider','fighter','elder','drone'):
            p = root / 'assets/enemies' / (name+'.webp')
            if p.read_bytes()[12:16] == b'VP8L':
                encode(p, Image.open(p), 91)
    elif site == 'LeadProtectors':
        thumbnail(root / 'assets/icon.png', 192)
        unused = root / 'assets/title.webp'
        if not any(b'title.webp' in data for data in text.values()):
            unused.unlink(missing_ok=True)
        # The atlas resolves all 47 filenames dynamically. Keep names and dimensions.
        for p in (root / 'guide/art').rglob('*.webp'):
            encode(p, Image.open(p), 80)
        for name in ('ride', 'prepare'):
            p = root / 'assets' / (name + '.webp')
            encode(p, Image.open(p), 83)
    elif site == 'GiniroNoTsubasa':
        # Legacy HTML must still redirect, including the privacy URL and fragment.
        if all(b'location.replace("../gin_no_tsubasa/' in text.get(root / f, b'')
               for f in ('index.html', 'privacy-policy.html')):
            for name in ('style.css', '016.png', 'app-icon.png', 'saiko.png'):
                p = root / name
                if p.exists() and not any(name.encode() in body for body in text.values()):
                    p.unlink()
                    text.pop(p, None)
    elif site == 'gin_no_tsubasa':
        assets = root / 'assets'
        thumbnail(assets / 'app-icon.png', 512)
        if not any(b'saiko.png' in body for body in text.values()):
            (assets / 'saiko.png').unlink(missing_ok=True)
        # Cards display at 150 px. Leave pixel-art hero layers at native resolution.
        for name in ('angel-gold.webp', 'angel-purple.webp'):
            p = assets / name
            im = Image.open(p)
            im.thumbnail((480, 480), Image.Resampling.LANCZOS)
            encode(p, im, 90, lossless=True, exact=True)
        changes[assets / '016.png'] = 94
    elif site == 'TurfOfAngel':
        # Vite publishes /images/. Do not ship the second source copy.
        for p in (root / 'public/images').glob('*.png'):
            served = root / 'images' / p.name
            if (served.exists() and p.read_bytes() == served.read_bytes()
                    and not any(b'public/images/' in data for data in text.values())):
                p.unlink()
        thumbnail(root / 'images/ic_launcher_foreground.png', 384)
        changes[root / 'images/Android_Xgirl.png'] = 93
    elif site == 'Blood-Ei-Oh-Den':
        # Preserve the 2x2 crop layout of the development diary spritesheets.
        for p in (root / 'assets/dev-notes').glob('*.webp'):
            if p.stem != 'staff' and p.stat().st_size > 300000:
                im = Image.open(p)
                im.thumbnail((1440, 810), Image.Resampling.LANCZOS)
                encode(p, im, 84)
    for p, quality in changes.items():
        # Only known literal basenames. Keep PNG links used by social previews.
        pattern = re.compile(rb'(?<![\w.-])'+re.escape(p.name.encode())+rb'(?![\w.-])')
        refs = [f for f,data in text.items() if pattern.search(data)]
        if not refs or len(list(root.rglob(p.name))) != 1:
            continue
        preview = p.name in ('ShisoGakuenKeyVisual_ja.png', 'orange-goal.png')
        targets = [f for f in refs if not preview or f.suffix == '.js']
        if not targets or not encode(p, Image.open(p), quality):
            continue
        for f in targets:
            text[f] = pattern.sub(p.with_suffix('.webp').name.encode(), text[f])
        if preview:
            thumbnail(p, 1200)
        elif not any(pattern.search(data) for data in text.values()):
            p.unlink()
    # Refresh HTML references to changed bundles so cached JS cannot request retired PNGs.
    for bundle, body in text.items():
        if bundle.suffix not in ('.js', '.css') or body == bundle.read_bytes():
            continue
        version = sha256(body).hexdigest()[:12].encode()
        link = re.compile(rb'(/'+re.escape(bundle.name.encode())+rb')(?:\?v=[a-z0-9]+)?(?=["\'])')
        for f in text:
            if f.suffix == '.html':
                text[f] = link.sub(lambda m: m[1]+b'?v='+version, text[f])
    for f,data in text.items():
        if f.read_bytes() != data:
            f.write_bytes(data)
    print(f'{site}: {before:,} -> {size(root):,} bytes')


for site in ('Shinso_Gakuen', 'Ei-Oh-Den', 'Blood-Ei-Oh-Den', 'pocketPatrol',
             'LeadProtectors', 'GiniroNoTsubasa', 'gin_no_tsubasa', 'TurfOfAngel'):
    optimize(site)
