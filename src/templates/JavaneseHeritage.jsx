import { useEffect, useState } from 'preact/hooks';
import '../styles/javanese-heritage.css';

function GununganSvg({ className = '' }) {
  return (
    <svg class={`jh-gunungan-svg ${className}`} viewBox="0 0 280 380" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="jh-gold-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F2DFA9" />
          <stop offset="48%" stop-color="#C59B43" />
          <stop offset="100%" stop-color="#9B7327" />
        </linearGradient>
        <linearGradient id="jh-sogan-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3B2116" />
          <stop offset="100%" stop-color="#1E100A" />
        </linearGradient>
      </defs>

      {/* Outer flame/aura halo */}
      <path
        d="M140 16C174 74 232 132 252 216C262 258 256 306 236 346H44C24 306 18 258 28 216C48 132 106 74 140 16Z"
        stroke="url(#jh-gold-grad)"
        stroke-opacity="0.32"
        stroke-width="1.2"
        stroke-dasharray="4 5"
      />

      {/* Main Gunungan / Kayon body */}
      <path
        d="M140 28C168 78 218 132 236 212C246 254 240 298 222 336H58C40 298 34 254 44 212C62 132 112 78 140 28Z"
        fill="url(#jh-sogan-grad)"
        stroke="url(#jh-gold-grad)"
        stroke-width="2"
      />

      {/* Inner filigree arch */}
      <path
        d="M140 50C163 94 204 142 220 212C228 248 222 288 208 320H72C58 288 52 248 60 212C76 142 117 94 140 50Z"
        stroke="#D8B76A"
        stroke-opacity="0.55"
        stroke-width="1.1"
      />

      {/* Kalpataru (Tree of Life) symmetrical branches */}
      <path
        d="M140 82V264M140 144C116 130 98 116 88 98M140 144C164 130 182 116 192 98M140 184C108 166 84 156 68 166M140 184C172 166 196 156 212 166M140 226C106 208 82 206 66 226M140 226C174 208 198 206 214 226"
        stroke="url(#jh-gold-grad)"
        stroke-width="1.5"
        stroke-linecap="round"
      />

      {/* Crown & jewel nodes */}
      <circle cx="140" cy="76" r="5" fill="#F2DFA9" />
      <circle cx="88" cy="98" r="3" fill="#D8B76A" />
      <circle cx="192" cy="98" r="3" fill="#D8B76A" />
      <circle cx="68" cy="166" r="3" fill="#D8B76A" />
      <circle cx="212" cy="166" r="3" fill="#D8B76A" />

      {/* Lower Gapura / Sanctuary Gate */}
      <path
        d="M92 320V268L140 246L188 268V320M114 320V282H166V320M140 282V320"
        stroke="url(#jh-gold-grad)"
        stroke-width="1.4"
      />
      <rect x="46" y="336" width="188" height="12" rx="3" fill="#4D191B" stroke="url(#jh-gold-grad)" stroke-width="1.2" />
    </svg>
  );
}

function WayangReliefSvg({ mirror = false }) {
  return (
    <svg
      class={`jh-wayang-svg ${mirror ? 'is-mirrored' : ''}`}
      viewBox="0 0 180 340"
      fill="none"
      aria-hidden="true"
    >
      {/* Classical Javanese crown & pierced leather filigree motif */}
      <path
        d="M28 326C32 276 42 232 54 196C40 174 36 142 52 114C38 96 42 70 62 56C66 36 82 22 98 18C92 42 100 62 118 76C136 88 144 106 138 124C126 128 118 136 118 146C128 152 132 162 124 170C132 178 128 190 116 196C134 218 146 254 148 326H28Z"
        fill="#22130C"
        fill-opacity="0.72"
        stroke="#C59B43"
        stroke-opacity="0.65"
        stroke-width="1.5"
      />
      {/* Traditional tatahan (carved filigree) arcs inside the silhouette */}
      <path
        d="M84 44C76 64 82 84 98 96M70 96C84 108 102 114 122 112M68 152C82 146 98 150 108 160M62 214C86 206 108 214 122 234M56 254C84 246 110 256 128 280"
        stroke="#E4C67B"
        stroke-opacity="0.55"
        stroke-width="1.1"
        stroke-linecap="round"
      />
      <circle cx="88" cy="74" r="2.2" fill="#E4C67B" opacity="0.7" />
      <circle cx="102" cy="134" r="2" fill="#E4C67B" opacity="0.7" />
      <circle cx="92" cy="236" r="2.5" fill="#E4C67B" opacity="0.6" />
    </svg>
  );
}

function GebyokCrestSvg({ className = '' }) {
  return (
    <svg class={`jh-gebyok-svg ${className}`} viewBox="0 0 380 96" fill="none" aria-hidden="true">
      {/* Symmetrical Javanese carved lintel & floral lung-lungan */}
      <path
        class="jh-carve-stroke"
        d="M20 76H360M44 62C78 62 98 44 124 30C148 18 170 14 190 14C210 14 232 18 256 30C282 44 302 62 336 62"
        stroke="#C59B43"
        stroke-width="1.6"
        stroke-linecap="round"
      />
      <path
        class="jh-carve-stroke"
        d="M190 14C178 28 176 44 190 58C204 44 202 28 190 14ZM142 32C132 46 112 54 92 52C106 40 124 32 142 32ZM238 32C248 46 268 54 288 52C274 40 256 32 238 32Z"
        stroke="#E4C67B"
        stroke-width="1.3"
        stroke-linecap="round"
      />
      {/* Melati (jasmine) central medallion */}
      <g class="jh-melati-cluster">
        <circle cx="190" cy="40" r="8" fill="#FAF4E8" stroke="#C59B43" stroke-width="1.2" />
        <circle cx="177" cy="44" r="5" fill="#FAF4E8" stroke="#C59B43" stroke-width="1" />
        <circle cx="203" cy="44" r="5" fill="#FAF4E8" stroke="#C59B43" stroke-width="1" />
        <circle cx="190" cy="40" r="2.4" fill="#C59B43" />
      </g>
      <circle cx="66" cy="62" r="2.5" fill="#C59B43" />
      <circle cx="314" cy="62" r="2.5" fill="#C59B43" />
    </svg>
  );
}

function MelatiGarland({ side = 'left' }) {
  return (
    <svg class={`jh-melati-garland is-${side}`} viewBox="0 0 90 170" fill="none" aria-hidden="true">
      <path d="M45 6C42 48 46 98 44 156" stroke="#C59B43" stroke-opacity="0.65" stroke-width="1.2" />
      <g class="jh-melati-bud">
        <circle cx="45" cy="24" r="8" fill="#FAF4E8" stroke="#C59B43" stroke-width="1" />
        <circle cx="45" cy="24" r="2.2" fill="#C59B43" />
        <circle cx="36" cy="48" r="6.5" fill="#FAF4E8" stroke="#C59B43" stroke-width="0.9" />
        <circle cx="54" cy="56" r="6.5" fill="#FAF4E8" stroke="#C59B43" stroke-width="0.9" />
        <circle cx="44" cy="80" r="7.5" fill="#FAF4E8" stroke="#C59B43" stroke-width="1" />
        <circle cx="44" cy="80" r="2" fill="#C59B43" />
        <ellipse cx="44" cy="112" rx="5" ry="9" fill="#FAF4E8" stroke="#C59B43" stroke-width="0.9" />
        <ellipse cx="44" cy="140" rx="4.5" ry="10" fill="#F3E9D6" stroke="#C59B43" stroke-width="0.9" />
      </g>
    </svg>
  );
}

function BatikParangBand() {
  return <div class="jh-parang-band" aria-hidden="true" />;
}

const GOLD_PARTICLES = [
  { left: '9%', top: '24%', delay: '0s', size: 4 },
  { left: '22%', top: '68%', delay: '1.8s', size: 3 },
  { left: '37%', top: '16%', delay: '3.1s', size: 3.5 },
  { left: '64%', top: '18%', delay: '0.9s', size: 3.5 },
  { left: '79%', top: '62%', delay: '2.5s', size: 4 },
  { left: '91%', top: '30%', delay: '4.2s', size: 3 },
  { left: '50%', top: '82%', delay: '1.4s', size: 3 },
];

export function JavaneseHeritage({ invitation, guestName, defaultGuest, onNavigate }) {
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
    document.body.classList.add('is-javanese-heritage');
    return () => document.body.classList.remove('is-javanese-heritage');
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(targetDate.getTime() - Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [eventDate]);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!opened) return;
    const elements = [...document.querySelectorAll('.jh-page .jh-reveal')];
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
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

    elements.forEach((el) => observer.observe(el));

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const cover = document.querySelector('.jh-cover');
        cover?.style.setProperty('--jh-parallax', `${Math.min(28, window.scrollY * 0.035)}px`);
      });
    };

    const sweep = () => {
      elements.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight * 0.95) {
          reveal(el);
        }
      });
    };

    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    const sweepTimer = window.setTimeout(sweep, 110);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sweep);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(sweepTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [opened]);

  async function openInvitation() {
    setOpened(true);
    const audio = document.querySelector('#jh-backsound');
    if (audio) {
      try {
        await audio.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    }
    window.setTimeout(() => document.querySelector('#jh-intro')?.scrollIntoView({ behavior: 'smooth' }), 90);
  }

  async function toggleMusic() {
    const audio = document.querySelector('#jh-backsound');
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
    <div class="jh-page">
      <audio id="jh-backsound" src={invitation.audio || '/audio/backsound.mp3'} loop preload="metadata" />

      {/* Subtle floating antique gold particles */}
      <div class="jh-particles" aria-hidden="true">
        {GOLD_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            class="jh-gold-particle"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>

      {/* Symmetrical Cover Undangan */}
      <header class={`jh-cover ${opened ? 'is-opened' : ''}`} id="jh-top">
        <img
          class="jh-cover-art"
          src="/assets/previews/javanese-forest-scene.svg"
          alt=""
          aria-hidden="true"
          fetchpriority="high"
          decoding="async"
        />
        <div class="jh-kawung-layer" aria-hidden="true" />
        <div class="jh-warm-aura" aria-hidden="true" />
        <div class="jh-forest-life" aria-hidden="true">
          <i class="jh-bird is-one" />
          <i class="jh-bird is-two" />
          <i class="jh-bird is-three" />
          <i class="jh-wind-leaf is-one" />
          <i class="jh-wind-leaf is-two" />
          <i class="jh-wind-leaf is-three" />
          <i class="jh-cover-petal is-one" />
          <i class="jh-cover-petal is-two" />
          <i class="jh-cover-petal is-three" />
        </div>

        <div class="jh-wayang-flank is-left" aria-hidden="true">
          <WayangReliefSvg />
        </div>
        <div class="jh-wayang-flank is-right" aria-hidden="true">
          <WayangReliefSvg mirror />
        </div>

        <div class="jh-cover-frame">
          <MelatiGarland side="left" />
          <MelatiGarland side="right" />

          <div class="jh-cover-card">
            <div class="jh-gunungan-wrap">
              <GununganSvg />
            </div>

            <span class="jh-eyebrow">{title}</span>
            <h1>
              {children ? (
                <>
                  {children.circumcision.shortName} <em>&amp;</em> {children.birth.shortName}
                </>
              ) : (
                primaryTitle
              )}
            </h1>
            <p class="jh-cover-date">{eventDateLabel}</p>

            <div class="jh-guest-plaque">
              <span>Katur Dhumateng / Kepada Yth.</span>
              <strong>{guestName}</strong>
            </div>

            <button type="button" class="jh-btn jh-btn-gold" onClick={openInvitation}>
              Buka Undangan
            </button>
          </div>
        </div>
      </header>

      <main class={`jh-main ${opened ? 'is-open' : ''}`}>
        <BatikParangBand />

        {/* Intro & Honorees (Symmetrical Gebyok Panel) */}
        <section class="jh-section jh-section-ivory" id="jh-intro">
          <div class="jh-wrap">
            <div class="jh-gebyok-panel jh-reveal jh-fade-up">
              <div class="jh-reveal jh-carving-reveal">
                <GebyokCrestSvg />
              </div>

              <span class="jh-kicker">Assalamu’alaikum Warahmatullahi Wabarakatuh</span>
              <p class="jh-lead">
                Dengan memohon rahmat serta ridho Allah SWT, kami mengharapkan kehadiran {guestName === defaultGuest ? 'Bapak/Ibu/Saudara/i' : guestName} dalam acara penuh syukur keluarga kami:
              </p>

              {children && (
                <div class="jh-honorees">
                  <article class="jh-honoree-card jh-reveal jh-fade-up" style={{ '--jh-delay': '80ms' }}>
                    <div class="jh-portrait-frame">
                      <img src={children.circumcision.portrait} alt={children.circumcision.name} loading="lazy" decoding="async" />
                    </div>
                    <span class="jh-badge">Acara Khitanan</span>
                    <h2>{children.circumcision.name}</h2>
                  </article>

                  <div class="jh-honoree-mid jh-reveal jh-gunungan-reveal" aria-hidden="true">
                    <span>&amp;</span>
                  </div>

                  <article class="jh-honoree-card jh-reveal jh-fade-up" style={{ '--jh-delay': '180ms' }}>
                    <div class="jh-portrait-frame">
                      <img src={children.birth.portrait} alt={children.birth.name} loading="lazy" decoding="async" />
                    </div>
                    <span class="jh-badge">Tasyakuran Kelahiran</span>
                    <h2>{children.birth.name}</h2>
                    {children.birth.birthDate && <small>Lahir {children.birth.birthDate}</small>}
                  </article>
                </div>
              )}

              {parents && (
                <p class="jh-parents">
                  Putra tercinta dari <strong>{parents.father}</strong> &amp; <strong>{parents.mother}</strong>
                </p>
              )}

              {verse && (
                <div class="jh-verse">
                  <div class="jh-gold-rule" aria-hidden="true" />
                  <p class="jh-verse-ar" lang="ar" dir="rtl">{verse.arabic}</p>
                  <blockquote>{verse.translation}</blockquote>
                  <cite>{verse.reference}</cite>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Gunungan Countdown & Detail Acara (Dark Brown & Deep Maroon) */}
        <section class="jh-section jh-section-royal" id="jh-acara">
          <div class="jh-kawung-layer" aria-hidden="true" />
          <div class="jh-side-wayang is-left jh-reveal jh-wayang-left" aria-hidden="true">
            <WayangReliefSvg />
          </div>
          <div class="jh-side-wayang is-right jh-reveal jh-wayang-right" aria-hidden="true">
            <WayangReliefSvg mirror />
          </div>

          <div class="jh-wrap jh-relative">
            <div class="jh-section-head is-light jh-reveal jh-fade-up">
              <div class="jh-mini-gunungan jh-reveal jh-gunungan-reveal">
                <GununganSvg className="is-compact" />
              </div>
              <span class="jh-kicker is-gold">Rangkaian Acara</span>
              <h2>Detail Tanggal &amp; Lokasi</h2>
              <p class="jh-date-plaque">{eventDateLabel}</p>
            </div>

            <div class="jh-countdown">
              {countdown.map((item, idx) => (
                <div
                  class="jh-count-box jh-reveal jh-fade-up"
                  key={item.label}
                  style={{ '--jh-delay': `${idx * 80}ms` }}
                >
                  <strong>{String(item.value).padStart(2, '0')}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div class="jh-event-grid">
              {events.map((ev, idx) => {
                const honoree = ev.child && children?.[ev.child] ? children[ev.child].name : ev.person;
                return (
                  <article
                    class="jh-event-card jh-reveal jh-fade-up"
                    key={ev.title}
                    style={{ '--jh-delay': `${idx * 120}ms` }}
                  >
                    <div class="jh-reveal jh-carving-reveal">
                      <GebyokCrestSvg className="is-small" />
                    </div>
                    <span class="jh-badge is-maroon">{ev.title}</span>
                    {honoree && <h3>{honoree}</h3>}
                    <div class="jh-event-meta">
                      <p><strong>Tanggal</strong> {eventDateLabel}</p>
                      <p><strong>Waktu</strong> {ev.time}</p>
                      <p><strong>Tempat</strong> {ev.place}</p>
                      {ev.address && <p class="jh-muted">{ev.address}</p>}
                    </div>
                    {ev.mapUrl && (
                      <a class="jh-btn jh-btn-maroon" href={ev.mapUrl} target="_blank" rel="noreferrer">
                        Lihat Peta Lokasi
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <BatikParangBand />

        {/* Galeri Foto Berurutan */}
        {gallery.length > 0 && (
          <section class="jh-section jh-section-beige" id="jh-galeri">
            <div class="jh-wrap">
              <div class="jh-section-head jh-reveal jh-fade-up">
                <div class="jh-reveal jh-carving-reveal">
                  <GebyokCrestSvg className="is-small" />
                </div>
                <span class="jh-kicker">Kenangan Keluarga</span>
                <h2>Galeri Momen</h2>
              </div>

              <div class="jh-gallery-grid">
                {gallery.map((item, idx) => (
                  <figure
                    class="jh-gallery-card jh-reveal jh-stagger-card"
                    key={item.src + idx}
                    style={{ '--jh-delay': `${idx * 120}ms` }}
                  >
                    <div class="jh-gallery-frame">
                      <img src={item.src} alt={item.alt || item.caption || 'Foto keluarga'} loading="lazy" decoding="async" />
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
          <section class="jh-section jh-section-ivory" id="jh-rsvp">
            <div class="jh-wrap">
              <div class="jh-gebyok-panel jh-rsvp-panel jh-reveal jh-fade-up">
                <div class="jh-section-head">
                  <div class="jh-reveal jh-carving-reveal">
                    <GebyokCrestSvg className="is-small" />
                  </div>
                  <span class="jh-kicker">Konfirmasi Kehadiran</span>
                  <h2>RSVP &amp; Doa Restu</h2>
                  {rsvp.note && <p class="jh-muted">{rsvp.note}</p>}
                </div>

                <form class="jh-form" onSubmit={submitRsvp}>
                  <div class="jh-field">
                    <label for="jh-nama">Nama Tamu</label>
                    <input
                      id="jh-nama"
                      name="nama"
                      required
                      defaultValue={guestName !== defaultGuest ? guestName : ''}
                      placeholder="Tuliskan nama Anda"
                    />
                  </div>
                  <div class="jh-field">
                    <label for="jh-hadir">Kehadiran</label>
                    <select id="jh-hadir" name="hadir" required>
                      <option value="">Pilih konfirmasi</option>
                      <option value="Hadir">InsyaAllah Hadir</option>
                      <option value="Belum Pasti">Belum Dapat Memastikan</option>
                      <option value="Berhalangan">Berhalangan Hadir</option>
                    </select>
                  </div>
                  <div class="jh-field">
                    <label for="jh-pesan">Doa &amp; Ucapan</label>
                    <textarea id="jh-pesan" name="pesan" placeholder="Tuliskan doa dan harapan terbaik" />
                  </div>
                  <button type="submit" class="jh-btn jh-btn-maroon jh-submit">
                    Kirim Konfirmasi
                  </button>
                  {rsvpSent && rsvpSummary && (
                    <p class="jh-rsvp-status" role="status" aria-live="polite">
                      Matur nuwun, {rsvpSummary.name}. Konfirmasi ({rsvpSummary.status}) tercatat pada pratinjau ini.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </section>
        )}

        {/* Tanda Kasih */}
        {banks.length > 0 && (
          <section class="jh-section jh-section-beige" id="jh-hadiah">
            <div class="jh-wrap">
              <div class="jh-section-head jh-reveal jh-fade-up">
                <span class="jh-kicker">Tanda Kasih</span>
                <h2>Kado &amp; Tali Asih</h2>
                <p class="jh-muted">Kehadiran dan doa restu Anda adalah kehormatan terbesar bagi kami.</p>
              </div>
              <div class="jh-gift-grid">
                {banks.map((bank, idx) => (
                  <article
                    class="jh-gift-card jh-reveal jh-fade-up"
                    key={bank.name}
                    style={{ '--jh-delay': `${idx * 100}ms` }}
                  >
                    <span class="jh-badge is-maroon">{bank.name}</span>
                    <strong>{bank.number}</strong>
                    {parents && <p>a.n. {parents.father} &amp; {parents.mother}</p>}
                    <button
                      type="button"
                      class="jh-btn jh-btn-outline"
                      onClick={() => copyText(bank.number, bank.name)}
                    >
                      {copied === bank.name ? 'Tersalin ✓' : 'Salin Rekening'}
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Closing Invitation */}
        <footer class="jh-closing">
          <div class="jh-kawung-layer" aria-hidden="true" />
          <div class="jh-warm-aura" aria-hidden="true" />
          <div class="jh-wrap jh-closing-inner jh-reveal jh-fade-up">
            <div class="jh-mini-gunungan jh-reveal jh-gunungan-reveal">
              <GununganSvg className="is-compact" />
            </div>
            <span class="jh-kicker is-gold">{closing?.heading || 'Matur Nuwun'}</span>
            <h2>{primaryTitle}</h2>
            <p class="jh-closing-msg">
              {closing?.message ||
                'Atas kehadiran serta doa restu Bapak/Ibu/Saudara/i, kami menghaturkan terima kasih yang sebesar-besarnya.'}
            </p>
            {parents && (
              <p class="jh-closing-parents">
                Wassalamu’alaikum Warahmatullahi Wabarakatuh
                <span>{parents.father} &amp; {parents.mother}</span>
              </p>
            )}
            {onNavigate && (
              <a
                class="jh-catalog-link"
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
        <nav class="jh-float" aria-label="Akses cepat">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicPlaying ? 'Jeda musik' : 'Putar musik'}
            title={musicPlaying ? 'Jeda musik' : 'Putar musik'}
          >
            {musicPlaying ? '♫' : '♪'}
          </button>
          <a href="#jh-top" aria-label="Kembali ke atas" title="Ke atas">↑</a>
          <a href="#jh-acara" aria-label="Acara" title="Acara">✦</a>
          {gallery.length > 0 && <a href="#jh-galeri" aria-label="Galeri" title="Galeri">▣</a>}
          {rsvpAvailable && <a href="#jh-rsvp" aria-label="RSVP" title="RSVP">♡</a>}
        </nav>
      )}
    </div>
  );
}
