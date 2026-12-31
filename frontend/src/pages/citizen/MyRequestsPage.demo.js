// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var openBtn = document.getElementById('open-filter-sheet-btn')
    var closeBtn = document.getElementById('close-filter-sheet-btn')
    var sheet = document.getElementById('filter-sheet')
    var applyBtn = document.getElementById('sheet-apply-btn')
    var resetBtn = document.getElementById('sheet-reset-btn')
    var emptyResetBtn = document.getElementById('empty-reset-filters-btn')
    var filterLabel = document.getElementById('filter-btn-label')
    var chipsBar = document.getElementById('active-chips-bar')
    var listSection = document.getElementById('requests-list-section')
    var noMatches = document.getElementById('variant-no-matches')

    openBtn.addEventListener('click', function () {
      sheet.hidden = false
      openBtn.setAttribute('aria-expanded', 'true')
    })

    function closeSheet() {
      sheet.hidden = true
      openBtn.setAttribute('aria-expanded', 'false')
    }

    closeBtn.addEventListener('click', closeSheet)

    function saveFilters(statuses, urgencies) {
      try {
        sessionStorage.setItem(
          'aidnexus_my_requests_filters',
          JSON.stringify({ statuses: statuses, urgencies: urgencies }),
        )
      } catch {}
    }

    function applyFromSheet() {
      var statuses = Array.from(sheet.querySelectorAll('input[name="status"]:checked')).map(function (c) {
        return c.value
      })
      var urgencies = Array.from(sheet.querySelectorAll('input[name="urgency"]:checked')).map(function (c) {
        return c.value
      })
      var total = statuses.length + urgencies.length
      filterLabel.textContent = total > 0 ? 'Filters (' + total + ')' : 'Filters'
      saveFilters(statuses, urgencies)

      var rows = Array.from(document.querySelectorAll('#requests-list > a'))
      var visibleCount = 0
      rows.forEach(function (row) {
        var s = row.getAttribute('data-status')
        var u = row.getAttribute('data-urgency')
        var okStatus = statuses.length === 0 || statuses.indexOf(s) !== -1
        var okUrgency = urgencies.length === 0 || urgencies.indexOf(u) !== -1
        var show = okStatus && okUrgency
        row.hidden = !show
        if (show) visibleCount++
      })

      listSection.hidden = visibleCount === 0
      noMatches.hidden = visibleCount > 0
      closeSheet()
    }

    applyBtn.addEventListener('click', applyFromSheet)

    function resetAll() {
      sheet.querySelectorAll('input[type="checkbox"]').forEach(function (c) {
        c.checked = false
      })
      chipsBar.innerHTML = ''
      applyFromSheet()
    }

    resetBtn.addEventListener('click', resetAll)
    emptyResetBtn.addEventListener('click', resetAll)

    chipsBar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter-kind]')
      if (!btn) return
      var kind = btn.getAttribute('data-filter-kind')
      var val = btn.getAttribute('data-filter-value')
      var cb = sheet.querySelector('input[name="' + kind + '"][value="' + val + '"]')
      if (cb) cb.checked = false
      btn.remove()
      applyFromSheet()
    })
  })()
}
