import assert from 'node:assert/strict'
import { forecastError, estimate } from '../src/lib/forecast.ts'
const demand = Array.from({length:98},(_,i)=> i%7===0 ? 100 : 20)
assert.equal(forecastError(demand),0)
assert.equal(forecastError([...demand.slice(0,97),160]),10)
assert.equal(forecastError(Array(98).fill(0)),null)
assert.equal(forecastError(demand.slice(1)),null)
assert.equal(estimate([...Array(83).fill(0),70],false),10)
console.log('Forecast checks passed on synthetic seasonal, sparse and changed demand')
