// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var mainCard = document.getElementById('handover-main-card')
    var secondReview = document.getElementById('variant-second-review')
    var confirmedPanel = document.getElementById('variant-confirmed-success')
    var mismatchPanel = document.getElementById('variant-mismatch')

    var yesBtn = document.getElementById('choose-yes-btn')
    var diffBtn = document.getElementById('choose-different-btn')
    var finalConfirmBtn = document.getElementById('final-confirm-btn')
    var backBtn = document.getElementById('back-to-choice-btn')
    var copyBtn = document.getElementById('copy-d61-btn')
    var copyFeedback = document.getElementById('copy-d61-feedback')

    yesBtn.addEventListener('click', function () {
      mainCard.hidden = true
      secondReview.hidden = false
    })

    backBtn.addEventListener('click', function () {
      secondReview.hidden = true
      mainCard.hidden = false
    })

    finalConfirmBtn.addEventListener('click', function () {
      secondReview.hidden = true
      confirmedPanel.hidden = false
    })

    diffBtn.addEventListener('click', function () {
      mainCard.hidden = true
      mismatchPanel.hidden = false
    })

    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('D-61').catch(function () {})
      }
      copyFeedback.hidden = false
      events.setTimeout(function () {
        copyFeedback.hidden = true
      }, 2000)
    })
  })()
}
