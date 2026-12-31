// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var summaryCard = document.getElementById('review-summary-card')
    var draftPill = document.getElementById('draft-status-pill')
    var desktopWrap = document.getElementById('desktop-submit-wrap')
    var mobileBar = document.getElementById('mobile-submit-bar')
    var desktopBtn = document.getElementById('desktop-submit-btn')
    var mobileBtn = document.getElementById('mobile-submit-btn')
    var successPanel = document.getElementById('variant-success')
    var copyBtn = document.getElementById('copy-ref-btn')
    var copyFeedback = document.getElementById('copy-feedback')
    var submitted = false

    function submitOnce() {
      if (submitted) return
      submitted = true
      desktopBtn.disabled = true
      mobileBtn.disabled = true
      summaryCard.hidden = true
      draftPill.hidden = true
      desktopWrap.hidden = true
      mobileBar.hidden = true
      successPanel.hidden = false
    }

    desktopBtn.addEventListener('click', submitOnce)
    mobileBtn.addEventListener('click', submitOnce)

    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('R-104').catch(function () {})
      }
      copyFeedback.hidden = false
      events.setTimeout(function () {
        copyFeedback.hidden = true
      }, 2000)
    })
  })()
}
