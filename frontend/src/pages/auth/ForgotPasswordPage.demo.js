// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var requestPanel = document.getElementById('recovery-request-panel')
    var sentPanel = document.getElementById('recovery-sent-panel')
    var form = document.getElementById('recovery-form')
    var emailEl = document.getElementById('email')
    var emailErr = document.getElementById('email-error')
    var offlineAlert = document.getElementById('offline-alert')
    var submittedEmailEl = document.getElementById('submitted-email')
    var changeEmailBtn = document.getElementById('change-email-btn')
    var resendBtn = document.getElementById('resend-btn')
    var resendTimer = null

    function startResendWait() {
      if (!resendBtn) return
      var secs = 30
      resendBtn.disabled = true
      resendBtn.textContent = 'Wait ' + secs + 's'
      clearInterval(resendTimer)
      resendTimer = events.setInterval(function () {
        secs -= 1
        if (secs <= 0) {
          clearInterval(resendTimer)
          resendBtn.disabled = false
          resendBtn.textContent = 'Resend'
        } else {
          resendBtn.textContent = 'Wait ' + secs + 's'
        }
      }, 1000)
    }

    if (form && emailEl) {
      form.addEventListener('submit', function (e) {
        e.preventDefault()
        if (offlineAlert) offlineAlert.hidden = navigator.onLine !== false
        if (navigator.onLine === false) return

        var val = emailEl.value.trim()
        var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
        if (emailErr) emailErr.hidden = valid
        if (!valid) {
          emailEl.focus()
          return
        }

        if (submittedEmailEl) submittedEmailEl.textContent = val
        if (requestPanel) requestPanel.hidden = true
        if (sentPanel) sentPanel.hidden = false
        startResendWait()
      })
    }

    if (changeEmailBtn && emailEl) {
      changeEmailBtn.addEventListener('click', function () {
        clearInterval(resendTimer)
        if (sentPanel) sentPanel.hidden = true
        if (requestPanel) requestPanel.hidden = false
        emailEl.focus()
        emailEl.select()
      })
    }

    if (resendBtn) {
      resendBtn.addEventListener('click', function () {
        startResendWait()
      })
    }
  })()
}
