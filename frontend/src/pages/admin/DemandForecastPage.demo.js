// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const forecasts = {
      water: {
        name: 'Drinking water',
        amount: '480 L',
        unit: 'L (Litres)',
        targetDay: '27 Dec 2026',
        model: '7-day moving average',
        days: '6 of 7 days',
        fallback: false,
        unavailable: false,
        explanation:
          'Limited history: calculated from 6 days of recorded requests since operations began. Treat this figure as a short-horizon guide rather than a seasonal baseline.',
      },
      ors: {
        name: 'ORS oral rehydration',
        amount: '145 L',
        unit: 'L (Litres)',
        targetDay: '27 Dec 2026',
        model: 'Fallback (simple mean)',
        days: '2 of 7 days',
        fallback: true,
        unavailable: false,
        explanation:
          'Limited history: only 2 days of recorded requests exist in the last 7 days. Confidence is low until more daily requests are logged.',
      },
      hygiene: {
        name: 'Hygiene kits',
        amount: '72 items',
        unit: 'item',
        targetDay: '27 Dec 2026',
        model: '7-day moving average',
        days: '5 of 7 days',
        fallback: false,
        unavailable: false,
        explanation:
          'Limited history: calculated from 5 days of recorded requests. Useful for short-term restocking checks alongside current shortages.',
      },
      lanterns: {
        name: 'Solar lanterns',
        amount: 'No estimate',
        unit: 'item',
        targetDay: '27 Dec 2026',
        model: 'Unavailable',
        days: '0 of 7 days',
        fallback: false,
        unavailable: true,
        explanation:
          'No recorded requests exist for solar lanterns yet, so no planning estimate can be produced.',
      },
    }

    const select = document.getElementById('forecast-resource-select')
    const presetBtns = document.querySelectorAll('[data-preset]')

    const elName = document.getElementById('forecast-resource-name')
    const elAmount = document.getElementById('forecast-amount')
    const elTargetInline = document.getElementById('forecast-target-inline')
    const elUnavailableNote = document.getElementById('forecast-unavailable-note')
    const elFallbackBadge = document.getElementById('fallback-badge')
    const elFallbackQuietNote = document.getElementById('forecast-fallback-quiet-note')
    const elModelLabel = document.getElementById('forecast-model-label')
    const elModelExp = document.getElementById('forecast-model-explanation')

    const metaQty = document.getElementById('meta-qty')
    const metaUnit = document.getElementById('meta-unit')
    const metaTarget = document.getElementById('meta-target-day')
    const metaModel = document.getElementById('meta-model')
    const metaDays = document.getElementById('meta-days')

    function renderForecast(key) {
      const f = forecasts[key]
      if (!f) return

      select.value = key
      elName.textContent = f.name
      elAmount.textContent = f.amount
      elTargetInline.textContent = f.unavailable ? '' : `for ${f.targetDay}`
      elUnavailableNote.hidden = !f.unavailable
      elFallbackBadge.hidden = !f.fallback
      elFallbackQuietNote.hidden = !f.fallback

      elModelLabel.textContent = f.model
      elModelExp.textContent = f.explanation

      metaQty.textContent = f.amount
      metaUnit.textContent = f.unit
      metaTarget.textContent = f.targetDay
      metaModel.textContent = f.model
      metaDays.textContent = f.days

      presetBtns.forEach((btn) => {
        const active = btn.dataset.preset === key
        btn.setAttribute('aria-pressed', active ? 'true' : 'false')
        btn.classList.toggle('border-light-primary', active)
        btn.classList.toggle('bg-light-primary-container', active)
        btn.classList.toggle('text-light-on-primary-container', active)
        btn.classList.toggle('border-light-outline-variant', !active)
        btn.classList.toggle('bg-light-surface', !active)
      })
    }

    select.addEventListener('change', () => renderForecast(select.value))
    presetBtns.forEach((btn) => btn.addEventListener('click', () => renderForecast(btn.dataset.preset)))

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer')
    document.getElementById('mobile-menu-open').addEventListener('click', () => {
      drawer.hidden = false
    })
    document.getElementById('mobile-menu-close').addEventListener('click', () => {
      drawer.hidden = true
    })
    document.getElementById('mobile-drawer-backdrop').addEventListener('click', () => {
      drawer.hidden = true
    })
    events.listen('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) drawer.hidden = true
    })
  })()
}
