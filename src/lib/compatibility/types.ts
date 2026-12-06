import type { BrowserCapabilityFlags } from '#/lib/browser-compatibility'

export type Ps1CompatibilityCopy = {
  capabilities: Array<{
    description: string
    icon: string
    key: keyof BrowserCapabilityFlags
    label: string
    requirement: string
  }>
  details: {
    capability: string
    priority: string
    result: string
    score: string
    scope: string
    update: string
    variability: string
    why: string
  }
  page: {
    browse: string
    description: string
    guide: ReadonlyArray<string>
    hero: string
    improveTitle: string
    intro: string
    local: string
    openRom: string
    ownDescription: string
    ownTitle: string
    results: string
    run: string
    scoreTitle: string
    scopeTitle: string
    title: string
  }
  readiness: {
    browser: string
    checking: string
    limited: string
    notReady: string
    ready: string
    score: string
  }
  status: {
    available: string
    checking: string
    unavailable: string
  }
}
