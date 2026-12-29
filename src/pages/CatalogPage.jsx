import { useEffect, useState } from 'preact/hooks';
import { templates, templateCategories } from '../templates.js';
import '../catalog.css';

function slugifyGuest(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || 'bapak-budi';
}

function UseTemplateModal({ template, onClose, onNavigate }) {
  const [guestInput, setGuestInput] = useState('Bapak Budi');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!template) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [template, onClose]);

  if (!template) return null;

  const sampleCode = template.sampleCode || 'kode';
  const samplePath = `/${sampleCode}/${slugifyGuest(guestInput)}`;
  const fullUrl = `${window.location.origin}${samplePath}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div class="cat-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={onClose}>
      <div class="cat-modal" onClick={(e) => e.stopPropagation()}>
        <button class="cat-modal-close" type="button" onClick={onClose} aria-label="Tutup">×</button>
        <div class="cat-modal-head">
          <span class="cat-pill">{template.category}</span>
          <h2 id="modal-title">Gunakan {template.name}</h2>
          <p>
            {template.available
              ? 'Template ini sudah aktif dan terhubung dengan sistem link tamu personal Secostarr.'
              : 'Template ini terdaftar di katalog dan siap dihubungkan saat desain halaman penuh diaktifkan.'}
          </p>
        </div>

        <div class="cat-modal-preview">
          <img src={template.previewImage} alt={`Preview ${template.name}`} />
          <div class="cat-modal-meta">
            <strong>Format Link Tamu</strong>
            <code>{samplePath}</code>
            <label class="cat-input-label" for="guest-sim">Coba nama tamu</label>
            <input
              id="guest-sim"
              class="cat-input"
              type="text"
              value={guestInput}
              onInput={(e) => setGuestInput(e.currentTarget.value)}
              placeholder="Contoh: Keluarga Andi"
            />
          </div>
        </div>

        <div class="cat-modal-actions">
          {template.available ? (
            <>
              <a
                class="cat-btn cat-btn-primary"
                href={samplePath}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onClose();
                  onNavigate(samplePath);
                }}
              >
                Buka Undangan
              </a>
              <button type="button" class="cat-btn cat-btn-ghost" onClick={copyLink}>
                {copied ? 'Tautan Tersalin ✓' : 'Salin Tautan'}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                class="cat-btn cat-btn-primary"
                onClick={() => {
                  onClose();
                  onNavigate(template.previewPath);
                }}
              >
                Lihat Halaman Preview
              </button>
              <button type="button" class="cat-btn cat-btn-ghost" onClick={onClose}>
                Tutup
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function CatalogPage({ previewSlug, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    document.body.classList.add('is-catalog');
    return () => document.body.classList.remove('is-catalog');
  }, []);

  const previewTemplate = previewSlug
    ? templates.find((t) => t.slug === previewSlug || t.id === previewSlug)
    : null;

  const visibleTemplates = activeCategory === 'Semua'
    ? templates
    : templates.filter((t) => t.category === activeCategory);

  function handleNavClick(event, path) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  }

  return (
    <div class="catalog-page">
      <header class="cat-nav">
        <div class="cat-wrap cat-nav-inner">
          <a class="cat-brand" href="/templates" onClick={(e) => handleNavClick(e, '/templates')}>
            <span class="cat-brand-mark" aria-hidden="true">✦</span>
            <span>Secostarr</span>
          </a>
          <nav class="cat-links" aria-label="Navigasi katalog">
            <a href="/" onClick={(e) => handleNavClick(e, '/')}>Undangan Utama</a>
            <a href="/a4s5/bapak-budi" onClick={(e) => handleNavClick(e, '/a4s5/bapak-budi')}>Demo Link Tamu</a>
            <a class="is-active" href="/templates" onClick={(e) => handleNavClick(e, '/templates')}>Katalog</a>
          </nav>
        </div>
      </header>

      {previewTemplate ? (
        <main class="cat-wrap cat-detail">
          <a class="cat-back" href="/templates" onClick={(e) => handleNavClick(e, '/templates')}>
            ← Kembali ke semua template
          </a>
          <div class="cat-detail-grid">
            <div class="cat-detail-frame">
              <img src={previewTemplate.previewImage} alt={`Preview ${previewTemplate.name}`} decoding="async" width="600" height="760" />
            </div>
            <div class="cat-detail-info">
              <div class="cat-meta-row">
                <span class="cat-pill">{previewTemplate.category}</span>
                <span class={`cat-status ${previewTemplate.available ? 'is-ready' : ''}`}>{previewTemplate.status}</span>
              </div>
              <h1>{previewTemplate.name}</h1>
              <p class="cat-detail-desc">{previewTemplate.description}</p>
              <div class="cat-palette-row">
                <span>Palet warna</span>
                <div class="cat-swatches">
                  {previewTemplate.palette.map((color) => (
                    <span class="cat-swatch" key={color} style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </div>
              <div class="cat-feature-box">
                <h3>Termasuk dalam template</h3>
                <ul>
                  <li>Link tamu personal format <code>/{'{kode}'}/{'{nama-tamu}'}</code></li>
                  <li>Responsif untuk mobile &amp; desktop</li>
                  <li>Struktur data terpisah dari desain</li>
                </ul>
              </div>
              <div class="cat-detail-actions">
                <button
                  type="button"
                  class="cat-btn cat-btn-primary"
                  onClick={() => setSelectedTemplate(previewTemplate)}
                >
                  Gunakan Template
                </button>
                {previewTemplate.available && (
                  <a
                    class="cat-btn cat-btn-ghost"
                    href={previewTemplate.previewPath}
                    onClick={(e) => handleNavClick(e, previewTemplate.previewPath)}
                  >
                    Buka Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main class="cat-wrap">
          <section class="cat-hero">
            <span class="cat-eyebrow">Koleksi Undangan Digital Secostarr</span>
            <h1>Template undangan yang dirancang rapi untuk setiap momen</h1>
            <p class="cat-subtitle">
              Desain siap pakai dengan tautan tamu personal, tampilan mobile-first, dan struktur terpisah agar mudah disesuaikan.
            </p>
            <div class="cat-filters" role="tablist" aria-label="Filter kategori template">
              {templateCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  class={`cat-filter ${activeCategory === category ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          <section class="cat-grid" aria-label="Daftar template undangan">
            {visibleTemplates.map((tpl) => (
              <article class="cat-card" key={tpl.id}>
                <a
                  class="cat-card-media"
                  href={tpl.previewPath}
                  onClick={(e) => handleNavClick(e, tpl.previewPath)}
                  aria-label={`Preview ${tpl.name}`}
                >
                  <img src={tpl.previewImage} alt={`Desain ${tpl.name}`} loading="lazy" decoding="async" width="600" height="760" />
                  <span class={`cat-badge ${tpl.available ? 'is-ready' : ''}`}>{tpl.status}</span>
                </a>
                <div class="cat-card-body">
                  <div class="cat-card-top">
                    <span class="cat-pill">{tpl.category}</span>
                    <div class="cat-swatches" aria-hidden="true">
                      {tpl.palette.map((color) => (
                        <span class="cat-swatch" key={color} style={{ backgroundColor: color }} />
                      ))}
                    </div>
                  </div>
                  <h2>{tpl.name}</h2>
                  <p>{tpl.description}</p>
                  <div class="cat-card-actions">
                    <a
                      class="cat-btn cat-btn-ghost"
                      href={tpl.previewPath}
                      onClick={(e) => handleNavClick(e, tpl.previewPath)}
                    >
                      Preview
                    </a>
                    <button
                      type="button"
                      class="cat-btn cat-btn-primary"
                      onClick={() => setSelectedTemplate(tpl)}
                    >
                      Gunakan Template
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </main>
      )}

      <footer class="cat-footer">
        <div class="cat-wrap cat-footer-inner">
          <span>Secostarr Digital Invitation</span>
          <a href="/" onClick={(e) => handleNavClick(e, '/')}>Kembali ke Undangan Utama</a>
        </div>
      </footer>

      <UseTemplateModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
