import { useEffect, useState } from 'preact/hooks';
import '../styles/modern-bloom.css';

function BotanicalCorner({ className = '' }) {
  return (
    <svg class={`mb-botanical-corner ${className}`} viewBox="0 0 260 260" fill="none" aria-hidden="true">
      {/* Eucalyptus branches */}
      <g class="mb-leaf-group">
        <path d="M24 228C48 164 88 108 162 46" stroke="#7A917E" stroke-width="1.6" stroke-linecap="round" />
        <path d="M40 198C78 166 126 146 196 132" stroke="#8BA18E" stroke-width="1.4" stroke-linecap="round" />
        <ellipse cx="64" cy="176" rx="18" ry="9" transform="rotate(-38 64 176)" fill="#96AD99" opacity="0.82" />
        <ellipse cx="94" cy="134" rx="19" ry="9.5" transform="rotate(-48 94 134)" fill="#7A917E" opacity="0.85" />
        <ellipse cx="132" cy="96" rx="17" ry="8.5" transform="rotate(-42 132 96)" fill="#A9BDA9" opacity="0.8" />
        <ellipse cx="164" cy="64" rx="14" ry="7" transform="rotate(-36 164 64)" fill="#7E9682" opacity="0.85" />
        <ellipse cx="102" cy="174" rx="16" ry="8" transform="rotate(-12 102 174)" fill="#89A08C" opacity="0.78" />
        <ellipse cx="144" cy="154" rx="17" ry="8.5" transform="rotate(-18 144 154)" fill="#A3B8A5" opacity="0.8" />
        <ellipse cx="186" cy="138" rx="14" ry="7" transform="rotate(-14 186 138)" fill="#748B78" opacity="0.8" />
        <path d="M18 154C42 110 72 68 118 28" stroke="#99AE9B" stroke-width="1.2" stroke-linecap="round" />
        <ellipse cx="54" cy="108" rx="15" ry="7.5" transform="rotate(-55 54 108)" fill="#B8C8B8" opacity="0.75" />
        <ellipse cx="90" cy="66" rx="14" ry="7" transform="rotate(-48 90 66)" fill="#8DA390" opacity="0.75" />
      </g>

      {/* Lily blossom */}
      <g class="mb-flower-group mb-lily">
        <path d="M128 118C112 96 112 72 128 54C144 72 144 96 128 118Z" fill="#FFFFFF" stroke="#DFD6C7" stroke-width="1" />
        <path d="M128 118C144 98 168 92 188 104C174 122 150 128 128 118Z" fill="#FAF6EE" stroke="#DFD6C7" stroke-width="1" />
        <path d="M128 118C148 126 164 146 160 168C140 160 126 140 128 118Z" fill="#FFFFFF" stroke="#DFD6C7" stroke-width="1" />
        <path d="M128 118C112 138 92 150 70 144C82 126 106 114 128 118Z" fill="#F8F4EC" stroke="#DFD6C7" stroke-width="1" />
        <path d="M128 118C104 114 86 98 82 76C104 82 120 98 128 118Z" fill="#FFFFFF" stroke="#DFD6C7" stroke-width="1" />
        <path d="M128 118L134 96M128 118L146 108M128 118L116 100" stroke="#C8A96E" stroke-width="1.2" stroke-linecap="round" />
        <circle cx="134" cy="95" r="2.2" fill="#C8A96E" />
        <circle cx="147" cy="108" r="2.2" fill="#C8A96E" />
        <circle cx="115" cy="99" r="2.2" fill="#C8A96E" />
      </g>

      {/* White Rose */}
      <g class="mb-flower-group mb-rose">
        <circle cx="72" cy="156" r="30" fill="#FFFFFF" stroke="#E4DACB" stroke-width="1" />
        <path d="M46 154C46 138 62 128 76 132C88 135 96 148 92 162C88 175 72 182 58 176C48 171 46 162 46 154Z" fill="#FAF6EE" stroke="#DFD4C3" stroke-width="1" />
        <path d="M55 154C56 142 68 136 78 140C86 144 88 156 82 164C74 172 60 168 55 154Z" fill="#FFFFFF" stroke="#DDD0BC" stroke-width="1" />
        <path d="M62 154C64 146 74 144 79 150C83 156 76 163 69 161C63 159 61 156 62 154Z" fill="#F2EAD9" stroke="#C8A96E" stroke-width="0.9" />
        <circle cx="71" cy="154" r="3.2" fill="#C8A96E" opacity="0.85" />
      </g>

      {/* Soft gold botanical accent dots */}
      <circle cx="146" cy="52" r="2.3" fill="#C8A96E" opacity="0.65" />
      <circle cx="188" cy="108" r="2" fill="#C8A96E" opacity="0.55" />
      <circle cx="48" cy="196" r="2.4" fill="#C8A96E" opacity="0.6" />
    </svg>
  );
}

function BotanicalCrest() {
  return (
    <svg class="mb-crest" viewBox="0 0 220 96" fill="none" aria-hidden="true">
      <g class="mb-leaf-group">
        <path d="M110 74C82 70 54 58 28 38" stroke="#7A917E" stroke-width="1.3" stroke-linecap="round" />
        <path d="M110 74C138 70 166 58 192 38" stroke="#7A917E" stroke-width="1.3" stroke-linecap="round" />
        <ellipse cx="76" cy="64" rx="14" ry="6.5" transform="rotate(20 76 64)" fill="#8CA38F" opacity="0.82" />
        <ellipse cx="52" cy="52" rx="13" ry="6" transform="rotate(28 52 52)" fill="#A6B9A8" opacity="0.78" />
        <ellipse cx="144" cy="64" rx="14" ry="6.5" transform="rotate(-20 144 64)" fill="#8CA38F" opacity="0.82" />
        <ellipse cx="168" cy="52" rx="13" ry="6" transform="rotate(-28 168 52)" fill="#A6B9A8" opacity="0.78" />
      </g>
      {/* Center White Rose + flanking Lily buds */}
      <g class="mb-flower-group">
        <path d="M88 54C80 42 82 30 92 24C98 34 98 46 88 54Z" fill="#FFFFFF" stroke="#DDD3C2" stroke-width="0.9" />
        <path d="M132 54C140 42 138 30 128 24C122 34 122 46 132 54Z" fill="#FFFFFF" stroke="#DDD3C2" stroke-width="0.9" />
        <circle cx="110" cy="48" r="18" fill="#FFFFFF" stroke="#DFD5C5" stroke-width="1" />
        <path d="M97 48C98 38 106 34 114 36C121 38 124 47 119 54C113 61 101 59 97 48Z" fill="#FAF6EE" stroke="#DDD1BE" stroke-width="0.9" />
        <path d="M104 48C105 42 112 40 116 44C119 48 114 54 108 53C104 52 103 50 104 48Z" fill="#F2EAD8" stroke="#C8A96E" stroke-width="0.8" />
        <circle cx="110" cy="48" r="2.2" fill="#C8A96E" />
      </g>
    </svg>
  );
}

function BotanicalDivider() {
  return (
    <div class="mb-divider" aria-hidden="true">
      <span class="mb-divider-line" />
      <svg class="mb-divider-sprig" viewBox="0 0 64 28" fill="none">
        <path d="M10 14H54" stroke="#C8A96E" stroke-width="1" stroke-linecap="round" />
        <ellipse cx="24" cy="10" rx="7" ry="3.5" transform="rotate(-24 24 10)" fill="#8CA38F" opacity="0.85" />
        <ellipse cx="40" cy="18" rx="7" ry="3.5" transform="rotate(-24 40 18)" fill="#8CA38F" opacity="0.85" />
        <circle cx="32" cy="14" r="4" fill="#FFFFFF" stroke="#C8A96E" stroke-width="1" />
      </svg>
      <span class="mb-divider-line" />
    </div>
  );
}

const FALLING_PETALS = [
  { left: '12%', delay: '0s', duration: '15s', size: 14 },
  { left: '34%', delay: '5s', duration: '18s', size: 11 },
  { left: '62%', delay: '2.5s', duration: '16s', size: 13 },
  { left: '84%', delay: '8s', duration: '19s', size: 12 },
  { left: '48%', delay: '11s', duration: '17s', size: 10 },
];

export function ModernBloom({ invitation, guestName, defaultGuest, onNavigate }) {
  const {
    title,
    eventDate,
    eventDateLabel,
    parents,
    children,
    events = [],
    banks = [],
    verse,
    gallery = [],
    rsvp,
    closing,
  } = invitation;

  const targetDate = new Date(eventDate);
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [remaining, setRemaining] = useState(() => targetDate.getTime() - Date.now());
  const [rsvpSent, setRsvpSent] = useState(false);
  const [rsvpSummary, setRsvpSummary] = useState(null);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    document.body.classList.add('is-modern-bloom');
    return () => document.body.classList.remove('is-modern-bloom');
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(targetDate.getTime() - Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [eventDate]);

  // Scroll animations: flower bloom, fade-up, stagger + subtle parallax
  useEffect(() => {
    if (!opened) return;
    const targets = [...document.querySelectorAll('.mb-page .mb-reveal')];
    const reveal = (el) => {
      el.classList.add('is-visible');
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.94) {
            reveal(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    const sweep = () => {
      targets.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight * 0.95) {
          reveal(el);
        }
      });
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const y = window.scrollY;
      document.documentElement.style.setProperty('--mb-parallax', `${Math.min(24, y * 0.04)}px`);
      document.documentElement.style.setProperty('--mb-parallax-slow', `${Math.min(18, y * 0.02)}px`);
    };

    const onScroll = () => {
      sweep();
      if (!reducedMotion && !rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    const sweepTimer = window.setTimeout(sweep, 100);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(sweepTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [opened]);

  async function openInvitation() {
    setOpened(true);
    const audio = document.querySelector('#mb-backsound');
    if (audio) {
      try {
        await audio.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    }
    window.setTimeout(() => document.querySelector('#mb-intro')?.scrollIntoView({ behavior: 'smooth' }), 90);
  }

  async function toggleMusic() {
    const audio = document.querySelector('#mb-backsound');
    if (!audio) return;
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

  async function copyText(text, key) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(''), 1800);
    } catch {
      setCopied('error');
    }
  }

  function submitRsvp(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setRsvpSummary({
      name: String(form.get('nama') || guestName),
      status: String(form.get('hadir') || 'Hadir'),
    });
    setRsvpSent(true);
    event.currentTarget.reset();
  }

  const totalSec = Math.max(0, Math.floor(remaining / 1000));
  const countdown = [
    { value: Math.floor(totalSec / 86400), label: 'Hari' },
    { value: Math.floor(totalSec / 3600) % 24, label: 'Jam' },
    { value: Math.floor(totalSec / 60) % 60, label: 'Menit' },
    { value: totalSec % 60, label: 'Detik' },
  ];

  const primaryTitle = children
    ? `${children.circumcision.shortName} & ${children.birth.shortName}`
    : title;

  const rsvpAvailable = Boolean(rsvp && rsvp.enabled !== false);

  return (
    <div class="mb-page">
      <audio id="mb-backsound" src={invitation.audio || '/audio/backsound.mp3'} loop preload="metadata" />

      {/* Occasional falling petals layer */}
      <div class="mb-petals-layer" aria-hidden="true">
        {FALLING_PETALS.map((petal, idx) => (
          <span
            key={idx}
            class="mb-falling-petal"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.35)}px`,
            }}
          />
        ))}
      </div>

      {/* Cover Undangan */}
      <header class={`mb-cover ${opened ? 'is-opened' : ''}`} id="mb-top">
        <BotanicalCorner className="is-top-left" />
        <BotanicalCorner className="is-bottom-right" />

        <div class="mb-cover-frame">
          <div class="mb-cover-inner">
            <BotanicalCrest />
            <span class="mb-eyebrow">{title}</span>
            <h1>
              {children ? (
                <>
                  {children.circumcision.shortName} <em>&amp;</em> {children.birth.shortName}
                </>
              ) : (
                primaryTitle
              )}
            </h1>
            <p class="mb-cover-date">{eventDateLabel}</p>

            <div class="mb-guest-card">
              <span>Kepada Yth.</span>
              <strong>{guestName}</strong>
            </div>

            <button type="button" class="mb-btn mb-btn-primary" onClick={openInvitation}>
              Buka Undangan
            </button>
          </div>
        </div>
      </header>

      {/* Main Invitation Content */}
      <main class={`mb-main ${opened ? 'is-open' : ''}`}>
        {/* Intro & Honorees */}
        <section class="mb-section mb-intro-section" id="mb-intro">
          <div class="mb-wrap">
            <div class="mb-card mb-intro-card mb-reveal mb-fade-up">
              <div class="mb-reveal mb-bloom-reveal">
                <BotanicalCrest />
              </div>
              <span class="mb-kicker">Assalamu’alaikum Warahmatullahi Wabarakatuh</span>
              <p class="mb-lead">
                Dengan memohon rahmat dan ridho Allah SWT, kami mengundang {guestName === defaultGuest ? 'Bapak/Ibu/Saudara/i' : guestName} untuk menghadiri rangkaian acara penuh syukur kami:
              </p>

              {children && (
                <div class="mb-honorees">
                  <article class="mb-honoree-card mb-reveal mb-fade-up" style={{ '--mb-delay': '80ms' }}>
                    <div class="mb-portrait-arch">
                      <img src={children.circumcision.portrait} alt={children.circumcision.name} loading="lazy" decoding="async" />
                    </div>
                    <span class="mb-tag">Acara Khitanan</span>
                    <h2>{children.circumcision.name}</h2>
                  </article>

                  <div class="mb-honoree-amp" aria-hidden="true">&amp;</div>

                  <article class="mb-honoree-card mb-reveal mb-fade-up" style={{ '--mb-delay': '180ms' }}>
                    <div class="mb-portrait-arch">
                      <img src={children.birth.portrait} alt={children.birth.name} loading="lazy" decoding="async" />
                    </div>
                    <span class="mb-tag">Tasyakuran Kelahiran</span>
                    <h2>{children.birth.name}</h2>
                    {children.birth.birthDate && <small>Lahir {children.birth.birthDate}</small>}
                  </article>
                </div>
              )}

              {parents && (
                <p class="mb-parents">
                  Putra tercinta dari <strong>{parents.father}</strong> &amp; <strong>{parents.mother}</strong>
                </p>
              )}

              {verse && (
                <div class="mb-verse">
                  <BotanicalDivider />
                  <p class="mb-verse-ar" lang="ar" dir="rtl">{verse.arabic}</p>
                  <blockquote>{verse.translation}</blockquote>
                  <cite>{verse.reference}</cite>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Countdown & Detail Tanggal / Lokasi Acara */}
        <section class="mb-section mb-events-section" id="mb-acara">
          <div class="mb-wrap">
            <div class="mb-section-head mb-reveal mb-fade-up">
              <span class="mb-kicker">Menuju Hari Bahagia</span>
              <h2>Detail Tanggal &amp; Lokasi</h2>
              <p class="mb-date-pill">{eventDateLabel}</p>
            </div>

            <div class="mb-countdown">
              {countdown.map((item, idx) => (
                <div
                  class="mb-count-box mb-reveal mb-fade-up"
                  key={item.label}
                  style={{ '--mb-delay': `${idx * 75}ms` }}
                >
                  <strong>{String(item.value).padStart(2, '0')}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div class="mb-event-grid">
              {events.map((ev, idx) => {
                const honoree = ev.child && children?.[ev.child] ? children[ev.child].name : ev.person;
                return (
                  <article
                    class="mb-card mb-event-card mb-reveal mb-fade-up"
                    key={ev.title}
                    style={{ '--mb-delay': `${idx * 120}ms` }}
                  >
                    <span class="mb-tag">{ev.title}</span>
                    {honoree && <h3>{honoree}</h3>}
                    <div class="mb-event-meta">
                      <p><strong>Tanggal</strong> {eventDateLabel}</p>
                      <p><strong>Waktu</strong> {ev.time}</p>
                      <p><strong>Tempat</strong> {ev.place}</p>
                      {ev.address && <p class="mb-muted">{ev.address}</p>}
                    </div>
                    {ev.mapUrl && (
                      <a class="mb-btn mb-btn-outline" href={ev.mapUrl} target="_blank" rel="noreferrer">
                        Buka Peta Lokasi
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Galeri Foto */}
        {gallery.length > 0 && (
          <section class="mb-section mb-gallery-section" id="mb-galeri">
            <div class="mb-wrap">
              <div class="mb-section-head mb-reveal mb-fade-up">
                <span class="mb-kicker">Momen Hangat</span>
                <h2>Galeri Keluarga</h2>
              </div>

              <div class="mb-gallery-grid">
                {gallery.map((item, idx) => (
                  <figure
                    class={`mb-gallery-item mb-reveal mb-fade-up ${idx === 0 ? 'is-featured' : ''}`}
                    key={item.src + idx}
                    style={{ '--mb-delay': `${idx * 95}ms` }}
                  >
                    <div class="mb-gallery-frame">
                      <img src={item.src} alt={item.alt || item.caption || 'Foto momen'} loading="lazy" decoding="async" />
                    </div>
                    {item.caption && <figcaption>{item.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* RSVP jika tersedia */}
        {rsvpAvailable && (
          <section class="mb-section mb-rsvp-section" id="mb-rsvp">
            <div class="mb-wrap">
              <div class="mb-card mb-rsvp-card mb-reveal mb-fade-up">
                <div class="mb-section-head">
                  <span class="mb-kicker">Konfirmasi Kehadiran</span>
                  <h2>RSVP &amp; Doa</h2>
                  {rsvp.note && <p class="mb-muted">{rsvp.note}</p>}
                </div>

                <form class="mb-form" onSubmit={submitRsvp}>
                  <div class="mb-field">
                    <label for="mb-nama">Nama Tamu</label>
                    <input
                      id="mb-nama"
                      name="nama"
                      required
                      defaultValue={guestName !== defaultGuest ? guestName : ''}
                      placeholder="Tuliskan nama Anda"
                    />
                  </div>
                  <div class="mb-field">
                    <label for="mb-hadir">Status Kehadiran</label>
                    <select id="mb-hadir" name="hadir" required>
                      <option value="">Pilih konfirmasi</option>
                      <option value="Hadir">InsyaAllah Hadir</option>
                      <option value="Belum Pasti">Belum Dapat Memastikan</option>
                      <option value="Berhalangan">Berhalangan Hadir</option>
                    </select>
                  </div>
                  <div class="mb-field">
                    <label for="mb-pesan">Doa &amp; Ucapan</label>
                    <textarea id="mb-pesan" name="pesan" placeholder="Tuliskan doa terbaik untuk keluarga kami" />
                  </div>
                  <button type="submit" class="mb-btn mb-btn-primary mb-submit">
                    Kirim Konfirmasi
                  </button>
                  {rsvpSent && rsvpSummary && (
                    <p class="mb-rsvp-status" role="status" aria-live="polite">
                      Terima kasih, {rsvpSummary.name}. Konfirmasi ({rsvpSummary.status}) telah dicatat pada pratinjau ini.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </section>
        )}

        {/* Tanda Kasih (opsional dari konfigurasi) */}
        {banks.length > 0 && (
          <section class="mb-section mb-gift-section" id="mb-hadiah">
            <div class="mb-wrap">
              <div class="mb-section-head mb-reveal mb-fade-up">
                <span class="mb-kicker">Tanda Kasih</span>
                <h2>Kado &amp; Doa Restu</h2>
                <p class="mb-muted">Doa restu Anda merupakan hadiah terindah bagi keluarga kami.</p>
              </div>
              <div class="mb-gift-grid">
                {banks.map((bank, idx) => (
                  <article
                    class="mb-card mb-gift-card mb-reveal mb-fade-up"
                    key={bank.name}
                    style={{ '--mb-delay': `${idx * 90}ms` }}
                  >
                    <span class="mb-tag">{bank.name}</span>
                    <strong>{bank.number}</strong>
                    {parents && <p>a.n. {parents.father} &amp; {parents.mother}</p>}
                    <button
                      type="button"
                      class="mb-btn mb-btn-outline"
                      onClick={() => copyText(bank.number, bank.name)}
                    >
                      {copied === bank.name ? 'Tersalin ✓' : 'Salin Nomor'}
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Closing Invitation */}
        <footer class="mb-closing">
          <BotanicalCorner className="is-footer-left" />
          <BotanicalCorner className="is-footer-right" />
          <div class="mb-wrap mb-closing-inner mb-reveal mb-fade-up">
            <div class="mb-reveal mb-bloom-reveal">
              <BotanicalCrest />
            </div>
            <span class="mb-kicker">{closing?.heading || 'Terima Kasih'}</span>
            <h2>{primaryTitle}</h2>
            <p class="mb-closing-msg">
              {closing?.message ||
                'Terima kasih atas doa terbaik dan kehadiran Anda dalam momen bahagia keluarga kami.'}
            </p>
            {parents && (
              <p class="mb-closing-parents">
                Wassalamu’alaikum Warahmatullahi Wabarakatuh
                <span>{parents.father} &amp; {parents.mother}</span>
              </p>
            )}
            {onNavigate && (
              <a
                class="mb-catalog-link"
                href="/templates"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate('/templates');
                }}
              >
                Lihat Katalog Template
              </a>
            )}
          </div>
        </footer>
      </main>

      {opened && (
        <nav class="mb-float" aria-label="Navigasi cepat">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicPlaying ? 'Jeda musik' : 'Putar musik'}
            title={musicPlaying ? 'Jeda musik' : 'Putar musik'}
          >
            {musicPlaying ? '♫' : '♪'}
          </button>
          <a href="#mb-top" aria-label="Kembali ke atas" title="Ke atas">↑</a>
          <a href="#mb-acara" aria-label="Acara" title="Acara">✦</a>
          {gallery.length > 0 && <a href="#mb-galeri" aria-label="Galeri" title="Galeri">▣</a>}
          {rsvpAvailable && <a href="#mb-rsvp" aria-label="RSVP" title="RSVP">♡</a>}
        </nav>
      )}
    </div>
  );
}
