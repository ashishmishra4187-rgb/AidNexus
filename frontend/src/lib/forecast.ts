export function mean(values: number[]) {
  return values.reduce((a, b) => a + b, 0) / values.length
}
export function estimate(days: number[], weekly: boolean) {
  if (!weekly) return Math.round(mean(days.slice(-7)))
  const x = days.slice(0, -7),
    y = days.slice(7),
    mx = mean(x),
    my = mean(y)
  const slope =
    x.reduce((sum, v, i) => sum + (v - mx) * (y[i] - my), 0) /
    (1 + x.reduce((sum, v) => sum + (v - mx) ** 2, 0))
  return Math.max(0, Math.round(my + slope * (days[days.length - 7] - mx)))
}

// Each prediction uses only the preceding 84 complete UTC days.
export function forecastError(days: number[]) {
  if (days.length !== 98 || !days.slice(-14).some(Boolean)) return null
  let sum = 0
  for (let i = 84; i < days.length; i++) {
    const train = days.slice(i-84,i)
    if (train.filter(Boolean).length < 14) return null
    sum += Math.abs(estimate(train,true) - days[i])
  }
  return Math.round(sum / 14 * 10) / 10
}
