// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const syncNowBtn = document.getElementById('sync-now-btn')
    const lastSyncText = document.getElementById('last-sync-text')

    if (syncNowBtn && lastSyncText) {
      syncNowBtn.addEventListener('click', function () {
        const now = new Date()
        const hh = String(now.getHours()).padStart(2, '0')
        const mm = String(now.getMinutes()).padStart(2, '0')
        lastSyncText.textContent =
          'Last sync attempted: ' + hh + ':' + mm + ' IST · Conflict on D-59 still needs review.'
      })
    }
  })()
}
