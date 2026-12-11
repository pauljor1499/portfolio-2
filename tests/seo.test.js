import { test } from 'node:test'
import assert from 'node:assert/strict'
import seo from '../seo.js'

function build(url) {
  const plugin = seo(url)
  const files = {}
  plugin.generateBundle.call({ emitFile: (file) => (files[file.fileName] = file.source), warn: () => {} })
  const tags = plugin.transformIndexHtml()
  const person = JSON.parse(tags.find((tag) => tag.tag === 'script').children)
  return { files, tags, person }
}

test('with an address: canonical link, preview image, sitemap', () => {
  const { files, tags, person } = build('https://example.dev/')
  assert.equal(tags.find((tag) => tag.attrs.rel === 'canonical').attrs.href, 'https://example.dev/')
  assert.equal(tags.find((tag) => tag.attrs.property === 'og:image').attrs.content, 'https://example.dev/img/og.jpg')
  assert.match(files['sitemap.xml'], /<loc>https:\/\/example\.dev\/<\/loc>/)
  assert.match(files['robots.txt'], /Sitemap: https:\/\/example\.dev\/sitemap\.xml/)
  assert.equal(person.url, 'https://example.dev/')
})

test('without an address: nothing points anywhere made up', () => {
  const { files, tags, person } = build(undefined)
  assert.equal(tags.length, 1)
  assert.equal(files['sitemap.xml'], undefined)
  assert.equal(files['robots.txt'], 'User-agent: *\nAllow: /\n')
  assert.equal(person.url, undefined)
  assert.equal(person.email, undefined)
  assert.equal(person.telephone, undefined)
})
