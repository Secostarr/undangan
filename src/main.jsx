import { render } from 'preact';
import { lazy, Suspense } from 'preact/compat';
import { useEffect, useState } from 'preact/hooks';
import { invitations, legacyInvitation } from './invitations.js';
import { templates } from './templates.js';
import './style.css';

const CatalogPage = lazy(() => import('./pages/CatalogPage.jsx').then((m) => ({ default: m.CatalogPage })));
const ModernBloom = lazy(() => import('./templates/ModernBloom.jsx').then((m) => ({ default: m.ModernBloom })));
const JavaneseHeritage = lazy(() => import('./templates/JavaneseHeritage.jsx').then((m) => ({ default: m.JavaneseHeritage })));

const DEFAULT_GUEST = 'Bapak/Ibu/Saudara/i';
const DEFAULT_TITLE = 'Khitanan Farel & Tasyakuran Alvaro';

function formatGuestName(raw) {
  if (!raw) return DEFAULT_GUEST;
  let decoded;
  try { decoded = decodeURIComponent(raw); } catch { return DEFAULT_GUEST; }
  return decoded.replace(/[-_+]+/g, ' ').trim().replace(/\b\w/g, (char) => char.toUpperCase()) || DEFAULT_GUEST;
}

function resolveRoute(pathname = window.location.pathname, search = window.location.search) {
  const params = new URLSearchParams(search);
  const queryGuest = params.get('to') || params.get('kepada');
  const parts = pathname.split('/').filter(Boolean);

  if (parts[0] === 'templates') {
    if (parts.length === 1) return { type: 'catalog', previewSlug: null };
    if (parts.length === 2) {
      const found = templates.find((t) => t.slug === parts[1] || t.id === parts[1]);
      return found ? { type: 'catalog', previewSlug: found.slug } : null;
    }
    return null;
  }

  if (!parts.length || (parts.length === 1 && parts[0] === 'index.html')) {
    return { type: 'invitation', invitation: legacyInvitation, guestName: formatGuestName(queryGuest) };
  }
  if (parts.length === 2 && /^[A-Za-z0-9]{4}$/.test(parts[0])) {
    const invitation = invitations[parts[0].toLowerCase()];
    if (!invitation) return null;
    return { type: 'invitation', invitation, guestName: formatGuestName(queryGuest || parts[1]) };
  }
  if (parts.length === 1 && /^[A-Za-z0-9]{4}$/.test(parts[0]) && invitations[parts[0].toLowerCase()]) return null;
  if (parts.length === 1) return { type: 'invitation', invitation: legacyInvitation, guestName: formatGuestName(queryGuest || parts[0]) };
  return null;
}

function App() {
  const [locationKey, setLocationKey] = useState(() => `${window.location.pathname}${window.location.search}`);

  useEffect(() => {
    const onPopState = () => setLocationKey(`${window.location.pathname}${window.location.search}`);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = resolveRoute(window.location.pathname, window.location.search);

  useEffect(() => {
    if (!route) {
      document.title = '404 · Undangan Tidak Ditemukan';
    } else if (route.type === 'catalog') {
      document.title = 'Katalog Template Undangan · Secostarr';
    } else if (route.invitation.template === 'modern-bloom') {
      document.title = `${route.invitation.title} · Modern Bloom`;
    } else if (route.invitation.template === 'javanese-heritage') {
      document.title = `${route.invitation.title} · Javanese Heritage`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [locationKey]);

  function navigate(to) {
    if (`${window.location.pathname}${window.location.search}` === to) return;
    window.history.pushState({}, '', to);
    setLocationKey(to);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  if (!route) return <NotFound onNavigate={navigate} />;
  if (route.type === 'catalog') {
    return (
      <Suspense fallback={<div class="route-loading" aria-busy="true">Memuat katalog…</div>}>
        <CatalogPage previewSlug={route.previewSlug} onNavigate={navigate} />
      </Suspense>
    );
  }
  if (route.invitation.template === 'modern-bloom') {
    return (
      <Suspense fallback={<div class="route-loading" aria-busy="true">Memuat undangan…</div>}>
        <ModernBloom
          invitation={route.invitation}
          guestName={route.guestName}
          defaultGuest={DEFAULT_GUEST}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }
  if (route.invitation.template === 'javanese-heritage') {
    return (
      <Suspense fallback={<div class="route-loading" aria-busy="true">Memuat undangan…</div>}>
        <JavaneseHeritage
          invitation={route.invitation}
          guestName={route.guestName}
          defaultGuest={DEFAULT_GUEST}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }
  if (route.invitation.template !== 'classic') return <NotFound onNavigate={navigate} />;
  return <InvitationPage invitation={route.invitation} guestName={route.guestName} />;
}

function NotFound({ onNavigate }) {
  return (
    <main class="not-found">
      <div class="not-found-card">
        <span>404</span>
        <h1>Undangan tidak ditemukan</h1>
        <p>Periksa kembali kode undangan atau tautan yang Anda terima.</p>
        <div class="not-found-actions">
          <a
            class="button"
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onNavigate('/');
            }}
          >
            Kembali
          </a>
          <a
            class="button"
            href="/templates"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onNavigate('/templates');
            }}
          >
            Lihat Katalog
          </a>
        </div>
      </div>
    </main>
  );
}

function InvitationPage({ invitation, guestName }) {
  const eventDate = new Date(invitation.eventDate);
  const { children, parents, events, banks, eventDateLabel, verse } = invitation;
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [sent, setSent] = useState(false);
  const [remaining, setRemaining] = useState(eventDate.getTime() - Date.now());
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(eventDate.getTime() - Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!opened) return;
    const items = [...document.querySelectorAll('main .kicker, main .section-title, .panel, .story-grid > *, .count-box')];
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const reveal = (el) => {
      el.classList.add('is-visible');
      observer.unobserve(el);
    };
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) reveal(entry.target);
    }), { threshold: 0.01, rootMargin: '0px 0px -24px 0px' });
    items.forEach((item) => { item.classList.add('scroll-reveal'); observer.observe(item); });
    const sweep = () => items.forEach((el) => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight * 0.96) reveal(el);
    });
    window.addEventListener('scroll', sweep, { passive: true });
    const timer = window.setTimeout(sweep, 120);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sweep);
      window.clearTimeout(timer);
    };
  }, [opened]);

  async function copy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      window.setTimeout(() => setCopied(''), 1800);
    } catch {
      setCopied('Gagal menyalin');
    }
  }

  async function openInvitation() {
    setOpened(true);
    const audio = document.querySelector('#backsound');
    try {
      await audio.play();
      setMusicPlaying(true);
    } catch {
      setMusicPlaying(false);
    }
    window.setTimeout(() => document.querySelector('#undangan')?.scrollIntoView({ behavior: 'smooth' }), 80);
  }

  async function toggleMusic() {
    const audio = document.querySelector('#backsound');
    if (audio.paused) {
      try {
        await audio.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  const time = Math.max(0, Math.floor(remaining / 1000));
  const countdown = [Math.floor(time / 86400), Math.floor(time / 3600) % 24, Math.floor(time / 60) % 60, time % 60];

  return (
    <>
      <audio id="backsound" src="/audio/backsound.mp3" loop preload="metadata" />
      <header class={`cover ${opened ? 'cover-open' : ''}`} id="top">
        <div class="cover-art" aria-hidden="true">
          <span class="cover-ornament">❧</span>
          <span class="cover-house">⌂</span>
          {Array.from({ length: 10 }, (_, i) => <span class={`spark s${i + 1}`} key={i}>✦</span>)}
        </div>
        <div class="cover-content">
          <div class="eyebrow">Undangan Khitanan &amp; Tasyakuran</div>
          <h1>{children.circumcision.shortName} <i>&amp;</i> {children.birth.shortName}</h1>
          <p class="guest-label">Kepada Yth.</p>
          <p class="guest-name">{guestName}</p>
          <button class="button cover-button" onClick={openInvitation}>♧ &nbsp; Buka Undangan</button>
        </div>
        <div class="cover-date">{eventDateLabel.toUpperCase()}</div>
      </header>
      <main class={opened ? 'invitation invitation-open' : 'invitation'}>
        <section class="intro-section center" id="undangan"><div class="panel wrap">
          <div class="monogram">Tasyakuran</div><div class="kicker">Assalamu’alaikum Warahmatullahi Wabarakatuh</div>
          <p class="intro">Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara khitanan serta tasyakuran kelahiran putra-putra kami:</p>
          <div class="boys-grid">
            <article class="boy-card"><img src={children.circumcision.portrait} alt={`Foto ${children.circumcision.name}`} loading="lazy" /><div class="boy-info"><span>Acara Khitanan</span><h2>{children.circumcision.name}</h2></div></article>
            <div class="boys-divider" aria-hidden="true">&amp;</div>
            <article class="boy-card"><img src={children.birth.portrait} alt={`Foto ${children.birth.name}`} loading="lazy" /><div class="boy-info"><span>Tasyakuran Kelahiran</span><h2>{children.birth.name}</h2><small>{children.birth.birthDate}</small></div></article>
          </div>
          <p class="intro">Putra tercinta dari {parents.father} &amp; {parents.mother}.<br />{guestName === DEFAULT_GUEST ? `Merupakan kebahagiaan bagi kami apabila ${DEFAULT_GUEST} berkenan hadir dan memberikan doa.` : `Kehadiran ${guestName} akan menjadi kebahagiaan dan doa terbaik bagi putra-putra kami.`}</p>
        </div></section>
        <section class="verse-section center"><div class="panel wrap"><div class="kicker">Firman Allah SWT · {verse.reference}</div><p class="verse-arabic" lang="ar" dir="rtl">{verse.arabic}</p><blockquote>{verse.translation}</blockquote><p class="verse-note">Semoga kita senantiasa menjadi hamba yang bersyukur atas setiap karunia-Nya.</p></div></section>
        <section class="countdown-section center"><div class="wrap"><div class="kicker">Catat tanggalnya</div><h2 class="section-title">Menuju hari tasyakuran</h2>
          <div class="countdown">{countdown.map((value, i) => <div class="count-box" key={i}><strong>{String(value).padStart(2, '0')}</strong><span>{['Hari', 'Jam', 'Menit', 'Detik'][i]}</span></div>)}</div>
          <p class="date-line">{eventDateLabel}</p>
        </div></section>
        <section class="events-section center" id="acara"><div class="wrap"><div class="kicker">Dengan penuh rasa syukur</div><h2 class="section-title">Rangkaian Acara</h2>
          <div class="event-grid">{events.map((event) => <article class="panel event-card" key={event.title}><div class="kicker">{event.title}</div><h3>{children[event.child].name}</h3><p class="date-line">{eventDateLabel}</p><p>{event.time}</p><hr /><strong>{event.place}</strong><p>{event.address}</p><a class="button" href={event.mapUrl} target="_blank" rel="noreferrer">⌖ &nbsp; Lihat Lokasi</a></article>)}</div>
        </div></section>
        <section class="live-section center"><div class="panel wrap"><div class="kicker">Doa untuk putra kami</div><h2 class="section-title">Tasyakuran Kelahiran</h2><p class="intro">Alhamdulillah telah lahir putra kami, {children.birth.name}, pada tanggal {children.birth.birthDate}. Semoga tumbuh sehat, berakhlak mulia, dan menjadi kebanggaan keluarga.</p><p class="date-line">Lahir pada: {children.birth.birthDate}</p></div></section>
        <section class="story-section center" id="kisah"><div class="wrap"><div class="kicker">Cerita keluarga</div><h2 class="section-title">Tumbuh bersama</h2><div class="story-grid"><img src="/assets/story.jpg" alt="Kenangan keluarga" decoding="async" /><div class="story-copy"><h3>Syukur atas Kelahiran</h3><p>Kelahiran {children.birth.name} pada {children.birth.birthDate} membawa kebahagiaan dan warna baru dalam keluarga kami. Dengan penuh rasa syukur, kami ingin berbagi kabar baik ini bersama keluarga dan sahabat.</p><h3>Langkah Pertama</h3><p>Di usia yang baik, {children.circumcision.name} akan menjalani khitan. Mohon doa agar kedua putra kami tumbuh sehat, saleh, dan selalu dalam lindungan Allah SWT.</p></div></div></div></section>
        <section class="rsvp-section center" id="rsvp"><div class="wrap"><div class="kicker">Konfirmasi dan doa</div><h2 class="section-title">Ucapan &amp; RSVP</h2><p class="intro">Kehadiran dan doa Anda adalah kebahagiaan bagi keluarga kami.</p>
          <form class="panel form" onSubmit={submit}><div class="field"><label for="nama">Nama</label><input id="nama" name="nama" required autoComplete="name" placeholder="Nama lengkap" /></div><div class="field"><label for="hadir">Konfirmasi kehadiran</label><select id="hadir" name="hadir" required><option value="">Pilih jawaban</option><option>Hadir</option><option>Belum dapat memastikan</option><option>Berhalangan hadir</option></select></div><div class="field"><label for="pesan">Ucapan</label><textarea id="pesan" name="pesan" placeholder="Tuliskan doa dan ucapan" /></div><button class="button submit" type="submit">Kirim ✦</button>{sent && <p class="status" role="status" aria-live="polite">Terima kasih. RSVP demo ini belum mengirim data.</p>}</form>
        </div></section>
        <section class="gift-section center" id="hadiah"><div class="wrap"><div class="kicker">Tanda kasih</div><h2 class="section-title">Kado &amp; Tanda Kasih</h2><p class="intro">Doa restu Anda merupakan hadiah terbaik bagi putra kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening atau alamat berikut.</p>
          <div class="gift-grid">{banks.map((bank) => <article class="panel gift-card" key={bank.name}><div class="bank-mark">{bank.name}</div><strong class="account-number">{bank.number}</strong><p>a.n. {parents.father} &amp; {parents.mother}</p><button class="button" onClick={() => copy(bank.number, bank.name)}>{copied === bank.name ? 'Tersalin ✓' : '▣ Salin Rekening'}</button></article>)}</div>
          <article class="panel address-card"><div class="kicker">Kirim kado</div><p>Alamat pengiriman kado keluarga</p><button class="button" onClick={() => copy('Alamat pengiriman kado keluarga', 'alamat')}>{copied === 'alamat' ? 'Tersalin ✓' : '▣ Salin Alamat'}</button></article>
        </div></section>
        <footer class="footer center"><div class="kicker">Terima kasih</div><h2>{children.circumcision.shortName} &amp; {children.birth.shortName}</h2><p>Keluarga {parents.father} &amp; {parents.mother} · Terima kasih atas doa terbaik untuk putra-putra kami.</p></footer>
      </main>
      {opened && <nav class="float-actions" aria-label="Akses cepat"><button onClick={toggleMusic} aria-label={musicPlaying ? 'Jeda musik' : 'Putar musik'}>{musicPlaying ? '♫' : '♪'}</button><a href="#top" aria-label="Kembali ke atas">⌂</a><a href="#acara" aria-label="Lihat acara">♧</a><a href="#rsvp" aria-label="RSVP">♡</a><a href="#hadiah" aria-label="Hadiah">✉</a></nav>}
    </>
  );
}

render(<App />, document.getElementById('app'));
