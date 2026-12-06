import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
const read = path => JSON.parse(readFileSync(path, 'utf8'))
const pkg = read('package.json'), metadata = read('component-metadata.json'), descriptor = read('capability.json')
assert.equal(pkg.name, descriptor.package)
assert.deepEqual(Object.keys(pkg.exports).sort(), [...descriptor.publicExports].sort())
assert.equal(metadata.schemaVersion, 1)
for (const c of metadata.components) {
  assert.ok(pkg.exports[c.export], c.id)
  assert.ok(existsSync(pkg.exports[c.export]), c.id)
  const source = readFileSync(pkg.exports[c.export], 'utf8')
  assert.ok(!/--ui-|--api-|<style|v-html|@nuxt\/ui/.test(source), c.id + ': no competing token/style authority or unsafe rendering')
}
assert.ok(!Object.keys(pkg.exports).some(key => key === './theme' || key === './tokens.css'))
const badge = metadata.components.find(c => c.id === 'UiBadge')
assert.deepEqual(badge.props.tone.enum, ["neutral","success","info","warning","error","notification"])
const badgeSource = readFileSync(pkg.exports[badge.export], 'utf8')
for (const tone of badge.props.tone.enum) {
  const role = tone === 'neutral' ? 'base' : tone
  assert.ok(badgeSource.includes('bg-fill-' + role + '-default text-pen-' + role + '-default'), tone + ': matching semantic fill and pen')
}
const badgeTemplate = badgeSource.split('<template>')[1]
assert.match(badgeTemplate, /<span\b/)
assert.match(badgeTemplate, /rounded-full/)
assert.doesNotMatch(badgeTemplate, /\bborder\b|hover:|active:|focus:|@click|tabindex|role="button"/)
console.log('UI public export and ownership checks passed')
