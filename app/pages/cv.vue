<script setup lang="ts">
  import { Button } from '@/components/ui/button'
  import { Download, Minus, Plus } from '@lucide/vue'
  import { cvContent } from '@/data/cv'

  const { t, locale } = useI18n()

  const seoTitle = computed(() => t('seo.cv.title'))
  const seoDescription = computed(() => t('seo.cv.description'))

  useSeoMeta({
    title: seoTitle,
    description: seoDescription,
    ogTitle: seoTitle,
    ogDescription: seoDescription,
  })

  const content = computed(() => cvContent[locale.value === 'id' ? 'id' : 'en'])

  const email = 'ridhaarlianalhaqie@gmail.com'
  const phonePlaceholder = '+62 851-••••-••••'

  const links = [
    { label: 'linkedin.com/in/ridha-arlian', href: 'https://linkedin.com/in/ridha-arlian' },
    { label: 'ridhaarlian.my.id', href: 'https://ridhaarlian.my.id' },
    { label: 'github.com/ridha-arlian', href: 'https://github.com/ridha-arlian' },
  ]

  // The download is the real, already-blurred PDF checked into `public/cv/`.
  const pdfHref = computed(() =>
    locale.value === 'id' ? '/cv/ridhaarlianalhaqie-cv-id.pdf' : '/cv/ridhaarlianalhaqie-cv-en.pdf',
  )
  const pdfName = computed(() =>
    locale.value === 'id' ? 'ridhaarlianalhaqie - cv - id.pdf' : 'ridhaarlianalhaqie - cv - en.pdf',
  )

  // Viewer zoom: the sheet keeps its real 10pt layout and is only scaled, the
  // same way a PDF viewer zooms a page. The page around it never moves: the
  // scroller has `contain: layout paint` so a zoomed sheet cannot widen the
  // browser's layout viewport (that is what used to let the whole page pinch).
  const SHEET_PX = 8.5 * 96
  const ZOOM_MIN = 0.4
  const ZOOM_MAX = 2
  const zoomSteps = [ZOOM_MIN, 0.5, 0.75, 1, 1.25, 1.5, ZOOM_MAX]

  const scrollEl = ref<HTMLElement | null>(null)
  const sheetEl = ref<HTMLElement | null>(null)
  const zoom = ref(1)
  let autoFit = true

  const zoomLabel = computed(() => `${Math.round(zoom.value * 100)}%`)
  const canZoomOut = computed(() => zoom.value > ZOOM_MIN)
  const canZoomIn = computed(() => zoom.value < ZOOM_MAX)

  // The sheet is fitted before the first paint: without this it would render at
  // 100% (816px) until hydration and visibly jump to fit afterwards.
  useHead({
    script: [
      {
        key: 'cv-fit',
        tagPosition: 'head',
        innerHTML:
          "(function(){var w=document.documentElement.clientWidth;var p=w>=1024?64:w>=640?48:32;var z=Math.min(1,(Math.min(w,1280)-p)/816);if(z<1)document.documentElement.style.setProperty('--cv-zoom',String(Math.round(z*1000)/1000))})()",
      },
    ],
  })

  function fitZoom() {
    const container = scrollEl.value
    if (!container) return
    const ratio = container.clientWidth / SHEET_PX
    zoom.value = Math.min(1, Math.round(ratio * 1000) / 1000)
  }

  function zoomIn() {
    autoFit = false
    const next = zoomSteps.find((step) => step > zoom.value + 0.001)
    if (next) zoom.value = next
  }

  function zoomOut() {
    autoFit = false
    const previous = [...zoomSteps].reverse().find((step) => step < zoom.value - 0.001)
    if (previous) zoom.value = previous
  }

  function fitToWidth() {
    autoFit = true
    fitZoom()
  }

  function refitOnResize() {
    if (autoFit) fitZoom()
  }

  // The CSS variable drives the sheet, so the pre-paint script and Vue share one
  // value. On mount adopt whatever the script already chose.
  watch(zoom, (value) => {
    if (import.meta.client) {
      document.documentElement.style.setProperty('--cv-zoom', String(value))
    }
  })

  onMounted(() => {
    const sheet = sheetEl.value
    if (sheet) {
      const current = Number.parseFloat(getComputedStyle(sheet).zoom)
      if (Number.isFinite(current) && current > 0) {
        zoom.value = Math.round(current * 1000) / 1000
      }
    }
    window.addEventListener('resize', refitOnResize)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', refitOnResize)
    document.documentElement.style.removeProperty('--cv-zoom')
  })

  function displayLink(link: string) {
    return link.replace(/^https?:\/\//, '').replace(/\/$/, '')
  }
</script>

<template>
  <NuxtLayout>
    <section class="flex-1 min-h-0 flex flex-col pt-4 sm:pt-6">
      <div class="cv-controls flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:gap-3 sm:text-xs">
        <span class="hidden sm:inline">{{ content.ui.paperLabel }}</span>

        <div class="flex items-center">
          <Button
            variant="ghost"
            size="icon-xs"
            :disabled="!canZoomOut"
            :aria-label="content.ui.zoomOut"
            :title="content.ui.zoomOut"
            @click="zoomOut"
          >
            <Minus class="size-3" />
          </Button>
          <span class="w-10 text-center tabular-nums">{{ zoomLabel }}</span>
          <Button
            variant="ghost"
            size="icon-xs"
            :disabled="!canZoomIn"
            :aria-label="content.ui.zoomIn"
            :title="content.ui.zoomIn"
            @click="zoomIn"
          >
            <Plus class="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="xs"
            class="ml-1 uppercase"
            :aria-label="content.ui.fit"
            :title="content.ui.fit"
            @click="fitToWidth"
          >
            FIT
          </Button>
        </div>

        <Button as-child variant="ghost" size="sm" class="nav-button inline-flex items-center gap-2">
          <a :href="pdfHref" :download="pdfName">
            <Download class="size-3.5" />
            {{ content.ui.download }}
          </a>
        </Button>
      </div>

      <div ref="scrollEl" class="cv-scroll flex-1 min-h-0 overflow-auto pb-4 sm:pb-6">
        <article ref="sheetEl" class="cv-sheet">
          <header>
            <h1 class="cv-name">
              Ridha Arlian Alhaqie
            </h1>

            <p class="cv-contact">
              <a :href="`mailto:${email}`">{{ email }}</a>
              <span aria-hidden="true"> · </span>
              <span class="select-none blur-[4px]" aria-hidden="true">{{ phonePlaceholder }}</span>
              <span class="sr-only">{{ content.contact.hiddenPhone }}</span>
              <span aria-hidden="true"> · </span>
              {{ content.contact.location }}
            </p>

            <p class="cv-links">
              <template v-for="(link, index) in links" :key="link.href">
                <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
                <span v-if="index < links.length - 1" aria-hidden="true"> · </span>
              </template>
            </p>
          </header>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ content.summary.title }}
            </h2>
            <p class="cv-para">
              {{ content.summary.body }}
            </p>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ content.education.title }}
            </h2>
            <div v-for="(item, index) in content.education.items" :key="index" class="cv-item">
              <p class="cv-line">
                <strong>{{ item.degree }}</strong>
                <span>{{ item.date }}</span>
              </p>
              <p class="cv-meta">
                {{ item.school }}
              </p>
              <p>{{ item.gpa }}</p>
              <p>{{ item.thesis }}</p>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ content.experience.title }}
            </h2>
            <div v-for="(item, index) in content.experience.items" :key="index" class="cv-item">
              <p class="cv-line">
                <strong>{{ item.role }}</strong>
                <span>{{ item.date }}</span>
              </p>
              <p class="cv-meta">
                {{ item.company }}
              </p>
              <ul class="cv-bullets">
                <li v-for="(bullet, bulletIndex) in item.bullets" :key="bulletIndex">
                  {{ bullet }}
                </li>
              </ul>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ content.projects.title }}
            </h2>
            <div v-for="(item, index) in content.projects.items" :key="index" class="cv-item">
              <p class="cv-line">
                <span class="min-w-0">
                  <strong>{{ item.name }}</strong>
                  <template v-if="item.link">
                    <span aria-hidden="true"> · </span>
                    <a
                      :href="item.link"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="underline underline-offset-2 hover:opacity-60"
                    >{{ displayLink(item.link) }}</a>
                  </template>
                </span>
                <span>{{ item.date }}</span>
              </p>
              <p class="cv-meta">
                {{ item.stack }}
              </p>
              <ul class="cv-bullets">
                <li v-for="(bullet, bulletIndex) in item.bullets" :key="bulletIndex">
                  {{ bullet }}
                </li>
              </ul>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ content.skills.title }}
            </h2>
            <p v-for="(group, index) in content.skills.groups" :key="index" class="cv-para">
              <strong>{{ group.label }}:</strong>
              {{ group.items }}
            </p>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ content.organizations.title }}
            </h2>
            <div v-for="(item, index) in content.organizations.items" :key="index" class="cv-item">
              <p class="cv-line">
                <strong>{{ item.role }}</strong>
                <span>{{ item.date }}</span>
              </p>
              <p class="cv-meta">
                {{ item.org }}
              </p>
              <ul class="cv-bullets">
                <li v-for="(bullet, bulletIndex) in item.bullets" :key="bulletIndex">
                  {{ bullet }}
                </li>
              </ul>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ content.certificates.title }}
            </h2>
            <div v-for="(item, index) in content.certificates.items" :key="index" class="cv-item">
              <p class="cv-line">
                <strong>{{ item.name }}</strong>
                <span>{{ item.date }}</span>
              </p>
              <p class="cv-meta">
                {{ item.issuer }}
              </p>
            </div>
          </section>
        </article>
      </div>
    </section>

    <template #footer-text>
      {{ content.ui.footer }}
    </template>
  </NuxtLayout>
</template>
