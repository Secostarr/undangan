import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './style.css';

const eventDate = new Date('2027-01-25T09:00:00+07:00');
const events = [
  { title: 'Khitanan', person: 'Erlangga Farel Davian', time: '09.00 WIB – selesai', place: 'Dusun VII, Boyolali', address: 'Desa Hargomulyo' },
  { title: 'Tasyakuran Kelahiran', person: 'Alvaro Fathan Davian', time: '11.00 WIB – selesai', place: 'Dusun VII, Boyolali', address: 'Desa Hargomulyo' },
];
const banks = [
  { name: 'Bank BCA', number: 'Isi nomor rekening', owner: 'Frengky Kiswantoro, S.Pd & Yuni Tri Andari, S.Keb., Bdn.' },
  { name: 'Bank Mandiri', number: 'Isi nomor rekening', owner: 'Frengky Kiswantoro, S.Pd & Yuni Tri Andari, S.Keb., Bdn.' },
];

function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  const queryGuest = params.get('to') || params.get('kepada');
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const raw = queryGuest || (slug && slug !== 'index.html' ? slug.split('/').pop() : '');
  if (!raw) return 'Bapak/Ibu/Saudara/i';
  const decoded = decodeURIComponent(raw).replace(/[-_+]+/g, ' ').trim();
  return decoded.replace(/\b\w/g, (char) => char.toUpperCase());
}

function App() {
  const guestName = getGuestName();
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [sent, setSent] = useState(false);
  const [remaining, setRemaining] = useState(eventDate - Date.now());
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(eventDate - Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!opened) return;
    const items = [...document.querySelectorAll('main .kicker, main .section-title, .panel, .story-grid > *, .count-box')];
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
          <h1>Farel <i>&amp;</i> Fathan</h1>
          <p class="guest-label">Kepada Yth.</p>
          <p class="guest-name">{guestName}</p>
          <button class="button cover-button" onClick={openInvitation}>♧ &nbsp; Buka Undangan</button>
        </div>
        <div class="cover-date">SENIN · 25 JANUARI 2027</div>
      </header>
      <main class={opened ? 'invitation invitation-open' : 'invitation'}>
        <section class="intro-section center" id="undangan"><div class="panel wrap">
          <div class="monogram">Tasyakuran</div><div class="kicker">Assalamu’alaikum Warahmatullahi Wabarakatuh</div>
          <p class="intro">Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara khitanan serta tasyakuran kelahiran putra-putra kami:</p>
          <div class="boys-grid">
            <article class="boy-card"><img src="/assets/farel.jpg" alt="Foto Erlangga Farel Davian" loading="lazy" /><div class="boy-info"><span>Acara Khitanan</span><h2>Erlangga<br />Farel Davian</h2></div></article>
            <div class="boys-divider" aria-hidden="true">&amp;</div>
            <article class="boy-card"><img src="/assets/fathan.jpg" alt="Foto Alvaro Fathan Davian" loading="lazy" /><div class="boy-info"><span>Tasyakuran Kelahiran</span><h2>Alvaro<br />Fathan Davian</h2><small>14 Desember 2026</small></div></article>
          </div>
          <p class="intro">Putra tercinta dari Bapak Frengky Kiswantoro, S.Pd &amp; Ibu Yuni Tri Andari, S.Keb., Bdn.<br />{guestName === 'Bapak/Ibu/Saudara/i' ? 'Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa.' : `Kehadiran ${guestName} akan menjadi kebahagiaan dan doa terbaik bagi putra-putra kami.`}</p>
        </div></section>
        <section class="verse-section center"><div class="panel wrap"><div class="kicker">Firman Allah SWT · QS. Ibrahim: 7</div><p class="verse-arabic" lang="ar" dir="rtl">لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ</p><blockquote>“Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu.”</blockquote><p class="verse-note">Semoga kita senantiasa menjadi hamba yang bersyukur atas setiap karunia-Nya.</p></div></section>
        <section class="countdown-section center"><div class="wrap"><div class="kicker">Catat tanggalnya</div><h2 class="section-title">Menuju hari tasyakuran</h2>
          <div class="countdown">{countdown.map((value, i) => <div class="count-box" key={i}><strong>{String(value).padStart(2, '0')}</strong><span>{['Hari', 'Jam', 'Menit', 'Detik'][i]}</span></div>)}</div>
          <p class="date-line">Senin, 25 Januari 2027</p>
        </div></section>
        <section class="events-section center" id="acara"><div class="wrap"><div class="kicker">Dengan penuh rasa syukur</div><h2 class="section-title">Rangkaian Acara</h2>
          <div class="event-grid">{events.map((event) => <article class="panel event-card" key={event.title}><div class="kicker">{event.title}</div><h3>{event.person}</h3><p class="date-line">Senin, 25 Januari 2027</p><p>{event.time}</p><hr /><strong>{event.place}</strong><p>{event.address}</p><a class="button" href="https://maps.google.com/?q=Dusun+VII+Boyolali+Desa+Hargomulyo" target="_blank" rel="noreferrer">⌖ &nbsp; Lihat Lokasi</a></article>)}</div>
        </div></section>
        <section class="live-section center"><div class="panel wrap"><div class="kicker">Doa untuk putra kami</div><h2 class="section-title">Tasyakuran Kelahiran</h2><p class="intro">Alhamdulillah telah lahir putra kami, Alvaro Fathan Davian, pada tanggal 14 Desember 2026. Semoga tumbuh sehat, berakhlak mulia, dan menjadi kebanggaan keluarga.</p><p class="date-line">Lahir pada: Senin, 14 Desember 2026</p></div></section>
        <section class="story-section center" id="kisah"><div class="wrap"><div class="kicker">Cerita keluarga</div><h2 class="section-title">Tumbuh bersama</h2><div class="story-grid"><img src="/assets/story.jpg" alt="Kenangan keluarga" decoding="async" /><div class="story-copy"><h3>Syukur atas Kelahiran</h3><p>Kelahiran Alvaro Fathan Davian pada 14 Desember 2026 membawa kebahagiaan dan warna baru dalam keluarga kami. Dengan penuh rasa syukur, kami ingin berbagi kabar baik ini bersama keluarga dan sahabat.</p><h3>Langkah Pertama</h3><p>Di usia yang baik, Erlangga Farel Davian akan menjalani khitan. Mohon doa agar kedua putra kami tumbuh sehat, saleh, dan selalu dalam lindungan Allah SWT.</p></div></div></div></section>
        <section class="rsvp-section center" id="rsvp"><div class="wrap"><div class="kicker">Konfirmasi dan doa</div><h2 class="section-title">Ucapan &amp; RSVP</h2><p class="intro">Kehadiran dan doa Anda adalah kebahagiaan bagi keluarga kami.</p>
          <form class="panel form" onSubmit={submit}><div class="field"><label for="nama">Nama</label><input id="nama" name="nama" required autoComplete="name" placeholder="Nama lengkap" /></div><div class="field"><label for="hadir">Konfirmasi kehadiran</label><select id="hadir" name="hadir" required><option value="">Pilih jawaban</option><option>Hadir</option><option>Belum dapat memastikan</option><option>Berhalangan hadir</option></select></div><div class="field"><label for="pesan">Ucapan</label><textarea id="pesan" name="pesan" placeholder="Tuliskan doa dan ucapan" /></div><button class="button submit" type="submit">Kirim ✦</button>{sent && <p class="status" role="status" aria-live="polite">Terima kasih. RSVP demo ini belum mengirim data.</p>}</form>
        </div></section>
        <section class="gift-section center" id="hadiah"><div class="wrap"><div class="kicker">Tanda kasih</div><h2 class="section-title">Kado &amp; Tanda Kasih</h2><p class="intro">Doa restu Anda merupakan hadiah terbaik bagi putra kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening atau alamat berikut.</p>
          <div class="gift-grid">{banks.map((bank) => <article class="panel gift-card" key={bank.name}><div class="bank-mark">{bank.name}</div><strong class="account-number">{bank.number}</strong><p>a.n. {bank.owner}</p><button class="button" onClick={() => copy(bank.number, bank.name)}>{copied === bank.name ? 'Tersalin ✓' : '▣ Salin Rekening'}</button></article>)}</div>
          <article class="panel address-card"><div class="kicker">Kirim kado</div><p>Alamat pengiriman kado keluarga</p><button class="button" onClick={() => copy('Alamat pengiriman kado keluarga', 'alamat')}>{copied === 'alamat' ? 'Tersalin ✓' : '▣ Salin Alamat'}</button></article>
        </div></section>
        <footer class="footer center"><div class="kicker">Terima kasih</div><h2>Farel &amp; Fathan</h2><p>Keluarga Bapak Frengky Kiswantoro, S.Pd &amp; Ibu Yuni Tri Andari, S.Keb., Bdn. · Terima kasih atas doa terbaik untuk putra-putra kami.</p></footer>
      </main>
      {opened && <nav class="float-actions" aria-label="Akses cepat"><button onClick={toggleMusic} aria-label={musicPlaying ? 'Jeda musik' : 'Putar musik'}>{musicPlaying ? '♫' : '♪'}</button><a href="#top" aria-label="Kembali ke atas">⌂</a><a href="#acara" aria-label="Lihat acara">♧</a><a href="#rsvp" aria-label="RSVP">♡</a><a href="#hadiah" aria-label="Hadiah">✉</a></nav>}
    </>
  );
}

render(<App />, document.getElementById('app'));
