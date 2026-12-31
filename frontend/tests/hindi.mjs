import { readFileSync, readdirSync } from 'node:fs'
import { hindi } from '../src/hindi.ts'
import assert from 'node:assert/strict'

const keys = new Set(Object.keys(hindi))
const display = readFileSync('src/display.ts','utf8').split('const labels:')[1].split('export function localize')[0]
for(const match of display.matchAll(/(?:'([^']+)'|"([^"]+)"|(\w+))\s*:\s*['"]/g)) keys.add(match[1]||match[2]||match[3])
const labels = new Set()
for (const file of readdirSync('src',{recursive:true}).filter(path=>/\.tsx?$/.test(path))) {
  const source = readFileSync('src/'+file,'utf8')
  for(const match of source.matchAll(/\b(?:localize|translate)\(\s*(?:"([^"\n]+)"|'([^'\n]+)')\s*\)/g)) labels.add(match[1]||match[2])
}
assert.deepEqual([...labels].filter(key=>!keys.has(key) && /[a-z]/i.test(key)),[])
console.log(labels.size,'literal interface labels checked')
