// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    // Formula tooltip toggle
    const tooltipBtn = document.getElementById('formula-tooltip-btn')
    const tooltipBox = document.getElementById('formula-tooltip-box')
    tooltipBtn.addEventListener('click', () => {
      const open = tooltipBox.hidden
      tooltipBox.hidden = !open
      tooltipBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
    })

    // Resource filter: clearly scopes table and charts
    const resourceFilter = document.getElementById('resource-filter')
    const tableRows = document.querySelectorAll('#unmet-table-body tr')
    const chartLitres = document.getElementById('chart-group-litres')
    const chartItems = document.getElementById('chart-group-items')

    resourceFilter.addEventListener('change', () => {
      const val = resourceFilter.value
      tableRows.forEach((row) => {
        row.hidden = val !== 'all' && row.dataset.group !== val
      })
      chartLitres.hidden = val === 'items'
      chartItems.hidden = val === 'litres'
    })

    // Alternative state switcher: Standard vs No Denominator (0 total)
    const stateBtns = document.querySelectorAll('[data-report-state]')
    const kpiTotal = document.getElementById('kpi-total-requests')
    const kpiTotalFraction = document.getElementById('kpi-total-fraction')
    const kpiPct = document.getElementById('kpi-confirmed-pct')
    const kpiFraction = document.getElementById('kpi-confirmed-fraction')
    const kpiCritical = document.getElementById('kpi-critical-count')

    stateBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const state = btn.dataset.reportState
        stateBtns.forEach((b) => {
          const active = b === btn
          b.setAttribute('aria-pressed', active ? 'true' : 'false')
          b.classList.toggle('border-light-primary', active)
          b.classList.toggle('bg-light-primary-container', active)
          b.classList.toggle('text-light-on-primary-container', active)
          b.classList.toggle('border-light-outline-variant', !active)
          b.classList.toggle('bg-light-surface', !active)
        })

        if (state === 'no-denominator') {
          kpiTotal.textContent = '0'
          kpiTotalFraction.textContent = '0 confirmed · 0 open'
          kpiPct.textContent = 'Unavailable'
          kpiFraction.textContent = 'No denominator (0 total requests)'
          kpiCritical.textContent = '0'
        } else {
          kpiTotal.textContent = '100'
          kpiTotalFraction.textContent = '32 confirmed · 68 open or in progress'
          kpiPct.textContent = '32%'
          kpiFraction.textContent = '32 out of 100'
          kpiCritical.textContent = '8'
        }
      })
    })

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
