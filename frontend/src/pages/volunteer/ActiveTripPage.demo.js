// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const shareBtn = document.getElementById('share-position-btn')
    const gpsBox = document.getElementById('gps-permission-box')
    const gpsAllow = document.getElementById('gps-allow-btn')
    const gpsCancel = document.getElementById('gps-cancel-btn')
    const activeSharingBanner = document.getElementById('active-sharing-banner')
    const stopSharingBtn = document.getElementById('stop-sharing-btn')
    const mapPositionText = document.getElementById('map-position-text')
    const sheetPositionStatus = document.getElementById('sheet-position-status')

    const failureTrigger = document.getElementById('report-failure-trigger')
    const failureConfirm = document.getElementById('report-failure-confirm')
    const cancelFailureBtn = document.getElementById('cancel-failure-btn')
    const confirmFailureBtn = document.getElementById('confirm-failure-btn')

    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        gpsBox.hidden = false
        gpsAllow.focus()
      })
    }

    if (gpsCancel) {
      gpsCancel.addEventListener('click', function () {
        gpsBox.hidden = true
        shareBtn.focus()
      })
    }

    if (gpsAllow) {
      gpsAllow.addEventListener('click', function () {
        gpsBox.hidden = true
        shareBtn.hidden = true
        activeSharingBanner.hidden = false
        mapPositionText.textContent = 'Last location sent at 14:16 IST'
        sheetPositionStatus.textContent = 'Last location sent at 14:16 IST'
      })
    }

    if (stopSharingBtn) {
      stopSharingBtn.addEventListener('click', function () {
        activeSharingBanner.hidden = true
        shareBtn.hidden = false
        mapPositionText.textContent = 'Position sharing stopped'
        sheetPositionStatus.textContent = 'Position sharing paused · Trip remains in transit'
        shareBtn.focus()
      })
    }

    if (failureTrigger) {
      failureTrigger.addEventListener('click', function () {
        failureConfirm.hidden = false
        cancelFailureBtn.focus()
      })
    }

    if (cancelFailureBtn) {
      cancelFailureBtn.addEventListener('click', function () {
        failureConfirm.hidden = true
        failureTrigger.focus()
      })
    }

    if (confirmFailureBtn) {
      confirmFailureBtn.addEventListener('click', function () {
        failureConfirm.hidden = true
        failureTrigger.disabled = true
        failureTrigger.textContent = 'Failure reported'
      })
    }
  })()
}
