<script setup lang="ts">
  import { Button } from '@/components/ui/button'
  import { Download } from '@lucide/vue'

  const { t, tm } = useI18n()

  const seoTitle = computed(() => t('seo.cv.title'))
  const seoDescription = computed(() => t('seo.cv.description'))

  useSeoMeta({
    title: seoTitle,
    description: seoDescription,
    ogTitle: seoTitle,
    ogDescription: seoDescription,
  })

  const email = 'ridhaarlianalhaqie@gmail.com'
  const phonePlaceholder = '+62 851-••••-••••'

  const links = [
    { label: 'linkedin.com/in/ridha-arlian', href: 'https://linkedin.com/in/ridha-arlian' },
    { label: 'ridhaarlian.my.id', href: 'https://ridhaarlian.my.id' },
    { label: 'github.com/ridha-arlian', href: 'https://github.com/ridha-arlian' },
  ]

  // `tm` is only used to count entries: message values may be compiled into
  // functions at runtime, so every rendered string goes through `t`.
  function countOf(path: string) {
    const value = tm(path)
    return Array.isArray(value) ? value.length : 0
  }

  const educationCount = computed(() => countOf('cv.education.items'))
  const experienceCount = computed(() => countOf('cv.experience.items'))
  const projectCount = computed(() => countOf('cv.projects.items'))
  const skillCount = computed(() => countOf('cv.skills.groups'))
  const organizationCount = computed(() => countOf('cv.organizations.items'))
  const certificateCount = computed(() => countOf('cv.certificates.items'))

  function itemBullets(section: string, index: number) {
    return countOf(`cv.${section}.items[${index}].bullets`)
  }

  // v-for over numbers is 1-based; translations are 0-based.
  function key(path: string, index: number) {
    return `${path}[${index}]`
  }

  function displayLink(link: string) {
    return link.replace(/^https?:\/\//, '').replace(/\/$/, '')
  }

  function printCv() {
    if (import.meta.client) {
      window.print()
    }
  }
</script>

<template>
  <NuxtLayout>
    <section class="flex-1 min-h-0 flex flex-col pt-4 sm:pt-6">
      <div class="cv-controls flex items-center justify-between gap-3 pb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
        <span>{{ $t('cv.paperLabel') }}</span>
        <Button variant="ghost" size="sm" class="nav-button inline-flex items-center gap-2" @click="printCv">
          <Download class="size-3.5" />
          {{ $t('cv.download') }}
        </Button>
      </div>

      <div class="cv-scroll flex-1 min-h-0 overflow-y-auto pb-4 sm:pb-6">
        <article class="cv-sheet">
          <header>
            <h1 class="cv-name">
              Ridha Arlian Alhaqie
            </h1>

            <p class="cv-contact">
              <a :href="`mailto:${email}`">{{ email }}</a>
              <span aria-hidden="true"> · </span>
              <span class="select-none blur-[4px]" aria-hidden="true">{{ phonePlaceholder }}</span>
              <span class="sr-only">{{ $t('cv.contact.hiddenPhone') }}</span>
              <span aria-hidden="true"> · </span>
              {{ $t('cv.contact.location') }}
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
              {{ $t('cv.summary.title') }}
            </h2>
            <p class="cv-para">
              {{ $t('cv.summary.body') }}
            </p>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ $t('cv.education.title') }}
            </h2>
            <div v-for="entry in educationCount" :key="entry" class="cv-item">
              <p class="cv-line">
                <strong>{{ $t(key('cv.education.items', entry - 1) + '.degree') }}</strong>
                <span>{{ $t(key('cv.education.items', entry - 1) + '.date') }}</span>
              </p>
              <p class="cv-meta">
                {{ $t(key('cv.education.items', entry - 1) + '.school') }}
              </p>
              <p>{{ $t(key('cv.education.items', entry - 1) + '.gpa') }}</p>
              <p>{{ $t(key('cv.education.items', entry - 1) + '.thesis') }}</p>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ $t('cv.experience.title') }}
            </h2>
            <div v-for="entry in experienceCount" :key="entry" class="cv-item">
              <p class="cv-line">
                <strong>{{ $t(key('cv.experience.items', entry - 1) + '.role') }}</strong>
                <span>{{ $t(key('cv.experience.items', entry - 1) + '.date') }}</span>
              </p>
              <p class="cv-meta">
                {{ $t(key('cv.experience.items', entry - 1) + '.company') }}
              </p>
              <ul class="cv-bullets">
                <li v-for="bullet in itemBullets('experience', entry - 1)" :key="bullet">
                  {{ $t(key(`cv.experience.items[${entry - 1}].bullets`, bullet - 1)) }}
                </li>
              </ul>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ $t('cv.projects.title') }}
            </h2>
            <div v-for="entry in projectCount" :key="entry" class="cv-item">
              <p class="cv-line">
                <span class="min-w-0">
                  <strong>{{ $t(key('cv.projects.items', entry - 1) + '.name') }}</strong>
                  <template v-if="$t(key('cv.projects.items', entry - 1) + '.link')">
                    <span aria-hidden="true"> · </span>
                    <a
                      :href="$t(key('cv.projects.items', entry - 1) + '.link')"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="underline underline-offset-2 hover:opacity-60"
                    >{{ displayLink($t(key('cv.projects.items', entry - 1) + '.link')) }}</a>
                  </template>
                </span>
                <span>{{ $t(key('cv.projects.items', entry - 1) + '.date') }}</span>
              </p>
              <p class="cv-meta">
                {{ $t(key('cv.projects.items', entry - 1) + '.stack') }}
              </p>
              <ul class="cv-bullets">
                <li v-for="bullet in itemBullets('projects', entry - 1)" :key="bullet">
                  {{ $t(key(`cv.projects.items[${entry - 1}].bullets`, bullet - 1)) }}
                </li>
              </ul>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ $t('cv.skills.title') }}
            </h2>
            <p v-for="group in skillCount" :key="group" class="cv-para">
              <strong>{{ $t(key('cv.skills.groups', group - 1) + '.label') }}:</strong>
              {{ $t(key('cv.skills.groups', group - 1) + '.items') }}
            </p>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ $t('cv.organizations.title') }}
            </h2>
            <div v-for="entry in organizationCount" :key="entry" class="cv-item">
              <p class="cv-line">
                <strong>{{ $t(key('cv.organizations.items', entry - 1) + '.role') }}</strong>
                <span>{{ $t(key('cv.organizations.items', entry - 1) + '.date') }}</span>
              </p>
              <p class="cv-meta">
                {{ $t(key('cv.organizations.items', entry - 1) + '.org') }}
              </p>
              <ul class="cv-bullets">
                <li v-for="bullet in itemBullets('organizations', entry - 1)" :key="bullet">
                  {{ $t(key(`cv.organizations.items[${entry - 1}].bullets`, bullet - 1)) }}
                </li>
              </ul>
            </div>
          </section>

          <section class="cv-section">
            <h2 class="cv-section-title">
              {{ $t('cv.certificates.title') }}
            </h2>
            <div v-for="entry in certificateCount" :key="entry" class="cv-item">
              <p class="cv-line">
                <strong>{{ $t(key('cv.certificates.items', entry - 1) + '.name') }}</strong>
                <span>{{ $t(key('cv.certificates.items', entry - 1) + '.date') }}</span>
              </p>
              <p class="cv-meta">
                {{ $t(key('cv.certificates.items', entry - 1) + '.issuer') }}
              </p>
            </div>
          </section>
        </article>
      </div>
    </section>

    <template #footer-text>
      {{ $t('cv.footer') }}
    </template>
  </NuxtLayout>
</template>
