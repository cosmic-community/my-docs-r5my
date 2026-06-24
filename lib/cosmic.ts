import { createBucketClient } from '@cosmicjs/sdk'
import type { Section, Version, DocPage, ChangelogEntry } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render metafield values that may be strings or {key, value} objects
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

function sortByDisplayOrder<T extends { metadata: { display_order?: number } }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const orderA = a.metadata?.display_order ?? 9999
    const orderB = b.metadata?.display_order ?? 9999
    return orderA - orderB
  })
}

// ---- Sections ----
export async function getSections(): Promise<Section[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'sections' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return sortByDisplayOrder(response.objects as Section[])
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch sections')
  }
}

export async function getSection(slug: string): Promise<Section | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'sections', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return (response.object as Section) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch section')
  }
}

// ---- Doc Pages ----
export async function getDocPages(): Promise<DocPage[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'doc-pages' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return sortByDisplayOrder(response.objects as DocPage[])
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch doc pages')
  }
}

export async function getDocPagesBySection(sectionId: string): Promise<DocPage[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'doc-pages', 'metadata.section': sectionId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return sortByDisplayOrder(response.objects as DocPage[])
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch doc pages by section')
  }
}

export async function getDocPage(slug: string): Promise<DocPage | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'doc-pages', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return (response.object as DocPage) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch doc page')
  }
}

// ---- Versions ----
export async function getVersions(): Promise<Version[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'versions' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    const versions = response.objects as Version[]
    return versions.sort((a, b) => {
      const dateA = new Date(a.metadata?.release_date || '').getTime()
      const dateB = new Date(b.metadata?.release_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch versions')
  }
}

export async function getVersion(slug: string): Promise<Version | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'versions', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return (response.object as Version) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch version')
  }
}

// ---- Changelog ----
export async function getChangelogEntries(): Promise<ChangelogEntry[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'changelog-entries' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    const entries = response.objects as ChangelogEntry[]
    return entries.sort((a, b) => {
      const dateA = new Date(a.metadata?.date || '').getTime()
      const dateB = new Date(b.metadata?.date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch changelog entries')
  }
}