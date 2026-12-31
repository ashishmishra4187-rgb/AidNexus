// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var rows = document.querySelectorAll('[data-record-row]')
    var refreshBtn = document.getElementById('refresh-btn')
    var lastRefreshLabel = document.getElementById('last-refresh-label')

    // Save scroll and focused row when opening a related record
    rows.forEach(function (row) {
      row.addEventListener('click', function () {
        try {
          sessionStorage.setItem('aidnexus_notif_scroll', String(window.scrollY || 0))
          sessionStorage.setItem('aidnexus_notif_focus', row.getAttribute('data-record-row') || '')
        } catch {}
      })
    })

    // Restore scroll and focus on return
    try {
      var savedY = sessionStorage.getItem('aidnexus_notif_scroll')
      var savedFocus = sessionStorage.getItem('aidnexus_notif_focus')
      if (savedY !== null) {
        window.scrollTo(0, parseInt(savedY, 10) || 0)
      }
      if (savedFocus) {
        var target = document.querySelector('[data-record-row="' + savedFocus + '"]')
        if (target) target.focus()
      }
    } catch {}

    if (refreshBtn && lastRefreshLabel) {
      refreshBtn.addEventListener('click', function () {
        lastRefreshLabel.textContent = 'Personal inbox · Last refreshed 14:21 IST'
      })
    }
  })()
}
