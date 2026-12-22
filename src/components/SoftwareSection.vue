<script setup>
import { useI18n } from '../composables/useI18n.js'

const { t, locale } = useI18n()

const openSource = [
  {
    name: 'Agile V™ Agent Skills',
    desc_de: 'Open-Source-Skills-Bibliothek, die KI-gestützte Entwicklung in eine prüfbare Kette aus Anforderungen, unabhängiger Verifikation, menschlichen Freigaben und Audit-Evidenz überführt. Unterstützt Claude Code, Cursor, VS Code und GitHub Copilot; GxP-bewusst.',
    desc_en: 'Open-source skills library that turns AI-assisted engineering into a reviewable chain of requirements, independent verification, human approval gates and audit evidence. Supports Claude Code, Cursor, VS Code and GitHub Copilot; GxP-aware.',
    meta: 'CC BY-SA 4.0 · 60 ★',
    links: [
      { label: 'GitHub', href: 'https://github.com/Agile-V/agile_v_skills' },
      { label: 'agile-v.org', href: 'https://agile-v.org/' },
    ],
  },
  {
    name: 'opencode-llm-proxy',
    desc_de: 'Lokales LLM-Gateway auf OpenCode-Basis: spricht OpenAI-, Anthropic-, Gemini- und Responses-API-Formate gegen das in OpenCode konfigurierte Modell — mit Streaming und Tool/Function Calling.',
    desc_en: 'Local OpenCode-backed LLM gateway: speaks OpenAI, Anthropic, Gemini and Responses API formats against whichever model OpenCode has configured — with streaming and tool/function calling.',
    meta: 'MIT · 98 ★ · npm',
    links: [
      { label: 'GitHub', href: 'https://github.com/KochC/opencode-llm-proxy' },
      { label: 'npm', href: 'https://www.npmjs.com/package/opencode-llm-proxy' },
    ],
  },
  {
    name: 'DPS-150 Python Library',
    desc_de: 'Reine Python-Bibliothek mit async/await-API für das programmierbare Netzteil FNIRSI DPS-150 über serielle Kommunikation — vollständige Gerätesteuerung und Telemetrie.',
    desc_en: 'Pure Python async/await library for the FNIRSI DPS-150 programmable power supply over serial — full device control and telemetry.',
    meta: 'Python · 16 ★',
    links: [
      { label: 'GitHub', href: 'https://github.com/KochC/DPS-150-python-library' },
    ],
  },
  {
    name: 'DPS-150 macOS UI',
    desc_de: 'Native macOS-App zur Steuerung des FNIRSI DPS-150 Netzteils über die serielle Schnittstelle.',
    desc_en: 'Native macOS app for controlling the FNIRSI DPS-150 power supply over serial.',
    meta: 'Flutter · macOS · 3 ★',
    links: [
      { label: 'GitHub', href: 'https://github.com/KochC/DPS-150-OSX-UI' },
    ],
  },
]

const apps = [
  {
    name: 'Cronlet',
    desc_de: 'Shortcuts nach Zeitplan ausführen — in 45 Minuten, jede Stunde oder werktags um 17:00. Lokal, privat, ohne Konto.',
    desc_en: 'Run your Shortcuts on a schedule — in 45 minutes, every hour, or weekdays at 17:00. Local, private, no account.',
    meta_de: 'iOS · Produktivität',
    meta_en: 'iOS · Productivity',
    links: [
      { label: 'Details', href: '/apps/cronlet/' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/cronlet-shortcut-scheduler/id6819878633' },
    ],
  },
  {
    name: 'FreeSlots',
    desc_de: 'Verwandelt deine Kalender in sauber teilbare Verfügbarkeit — ohne Termindetails preiszugeben.',
    desc_en: 'Turns your calendars into clean, shareable availability — without exposing event details.',
    meta_de: 'iOS · Produktivität',
    meta_en: 'iOS · Productivity',
    links: [
      { label: 'Details', href: '/apps/freeslots/' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/freeslots-share-availability/id6808129276' },
    ],
  },
  {
    name: 'Sundown',
    desc_de: 'Ein Nachttisch-Sonnenuntergang: warmes Licht, dann tiefes Rot, dann dunkel. Jeden Style in 20 Sekunden testen.',
    desc_en: 'A bedside sunset light: warm light, then deep red, then dark. Preview any style in 20 seconds.',
    meta_de: 'iOS · Lifestyle',
    meta_en: 'iOS · Lifestyle',
    links: [
      { label: 'Details', href: '/apps/sundown/' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/sundown-sleep-light/id6807182599' },
    ],
  },
  {
    name: 'DropRoute',
    desc_de: 'Jede Datei mit einem Tipp aus dem Teilen-Menü in die passenden Files-Ordner speichern.',
    desc_en: 'Save any file from the share sheet into your favorite Files folders with one tap.',
    meta_de: 'iOS · Produktivität',
    meta_en: 'iOS · Productivity',
    links: [
      { label: 'Details', href: '/apps/droproute/' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/droproute-save-to-folder/id6819878022' },
    ],
  },
  {
    name: 'Isolo Cutout',
    desc_de: 'Jedes Objekt aus einem Foto auf dem iPhone ausschneiden und als transparentes PNG exportieren. Kein Konto, keine Uploads, keine Werbung.',
    desc_en: 'Lift any object out of a photo on your iPhone and keep it as a transparent PNG. No account, no uploads, no ads.',
    meta_de: 'iOS · Foto & Video',
    meta_en: 'iOS · Photo & Video',
    links: [
      { label: 'Details', href: '/apps/isolo/' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/isolo-cutout/id6833708879' },
    ],
  },
]
</script>

<template>
  <section id="software" class="section">
    <div class="container">
      <h2 class="section-title">{{ t('software.title') }}</h2>
      <p class="section-subtitle">{{ t('software.subtitle') }}</p>

      <div class="software-group">
        <div class="group-head">
          <h3 class="group-title">{{ t('software.open_source_title') }}</h3>
          <a href="https://github.com/KochC" target="_blank" rel="noopener" class="group-link">{{ t('software.github_link') }}</a>
        </div>
        <div class="software-grid">
          <article v-for="item in openSource" :key="item.name" class="software-card" v-spotlight>
            <div class="card-head">
              <h4 class="card-title">{{ item.name }}</h4>
              <span class="card-badge">{{ t('software.oss_badge') }}</span>
            </div>
            <p class="card-desc">{{ locale === 'de' ? item.desc_de : item.desc_en }}</p>
            <div class="card-foot">
              <span class="card-meta">{{ item.meta }}</span>
              <div class="card-links">
                <a v-for="link in item.links" :key="link.href" :href="link.href" target="_blank" rel="noopener" class="card-link">{{ link.label }} →</a>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="software-group">
        <div class="group-head">
          <h3 class="group-title">{{ t('software.apps_title') }}</h3>
          <a href="/apps/" class="group-link">{{ t('software.all_apps_link') }}</a>
        </div>
        <div class="software-grid">
          <article v-for="item in apps" :key="item.name" class="software-card" v-spotlight>
            <div class="card-head">
              <h4 class="card-title">{{ item.name }}</h4>
              <span class="card-badge">{{ t('software.app_badge') }}</span>
            </div>
            <p class="card-desc">{{ locale === 'de' ? item.desc_de : item.desc_en }}</p>
            <div class="card-foot">
              <span class="card-meta">{{ locale === 'de' ? item.meta_de : item.meta_en }}</span>
              <div class="card-links">
                <template v-for="link in item.links" :key="link.href">
                  <a v-if="link.href.startsWith('http')" :href="link.href" target="_blank" rel="noopener" class="card-link">{{ link.label }} →</a>
                  <a v-else :href="link.href" class="card-link">{{ link.label }} →</a>
                </template>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-subtitle {
  text-align: left;
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  margin-bottom: 40px;
  margin-top: -16px;
}

.software-group + .software-group {
  margin-top: 56px;
}

.group-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
}

.group-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text);
}

.group-link {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color var(--transition);
  white-space: nowrap;
}

.group-link:hover {
  color: var(--color-text);
}

.software-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.software-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 24px;
  transition: border-color var(--transition);
}

.software-card:hover {
  border-color: var(--color-text-muted);
}

.card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.card-badge {
  flex-shrink: 0;
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
  padding: 3px 10px;
  border-radius: var(--radius-pill);
}

.card-desc {
  flex: 1;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.65;
}

.card-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 12px;
  border-top: 1px solid var(--color-border-light);
}

.card-meta {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.card-links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.card-link {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;
}

.card-link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .software-group + .software-group {
    margin-top: 40px;
  }
  .software-grid {
    grid-template-columns: 1fr;
  }
  .software-card {
    padding: 20px;
  }
}
</style>
