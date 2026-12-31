// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var form = document.getElementById('reset-form')
    var resetCard = document.getElementById('reset-card')
    var successPanel = document.getElementById('reset-success-panel')
    var backLinkRow = document.getElementById('back-link-row')
    var tokenEl = document.getElementById('reset-token')
    var tokenErr = document.getElementById('token-error')
    var passEl = document.getElementById('new-password')
    var confirmEl = document.getElementById('confirm-password')
    var confirmErr = document.getElementById('confirm-error')
    var ruleLen = document.getElementById('rule-length')
    var ruleLenIcon = document.getElementById('rule-length-icon')
    var ruleMatch = document.getElementById('rule-match')
    var ruleMatchIcon = document.getElementById('rule-match-icon')
    var toggleNew = document.getElementById('toggle-new-password')
    var toggleNewIcon = document.getElementById('toggle-new-icon')
    var toggleConfirm = document.getElementById('toggle-confirm-password')
    var toggleConfirmIcon = document.getElementById('toggle-confirm-icon')

    function setupToggle(btn, input, icon, showLabel, hideLabel) {
      if (!btn || !input || !icon) return
      btn.addEventListener('click', function () {
        var isPass = input.type === 'password'
        input.type = isPass ? 'text' : 'password'
        btn.setAttribute('aria-pressed', isPass ? 'true' : 'false')
        btn.setAttribute('aria-label', isPass ? hideLabel : showLabel)
        icon.textContent = isPass ? 'visibility_off' : 'visibility'
      })
    }

    setupToggle(toggleNew, passEl, toggleNewIcon, 'Show new password', 'Hide new password')
    setupToggle(toggleConfirm, confirmEl, toggleConfirmIcon, 'Show confirm password', 'Hide confirm password')

    function updateRule(el, iconEl, ok) {
      if (!el || !iconEl) return
      iconEl.textContent = ok ? 'check_circle' : 'radio_button_unchecked'
      if (ok) {
        el.classList.remove('text-light-on-surface-variant')
        el.classList.add('text-light-primary')
        iconEl.classList.remove('text-light-on-surface-variant')
        iconEl.classList.add('text-light-primary')
      } else {
        el.classList.remove('text-light-primary')
        el.classList.add('text-light-on-surface-variant')
        iconEl.classList.remove('text-light-primary')
        iconEl.classList.add('text-light-on-surface-variant')
      }
    }

    function checkRules() {
      var p1 = passEl ? passEl.value : ''
      var p2 = confirmEl ? confirmEl.value : ''
      var lenOk = p1.length >= 8 && p1.length <= 16
      var matchOk = p1.length > 0 && p1 === p2
      updateRule(ruleLen, ruleLenIcon, lenOk)
      updateRule(ruleMatch, ruleMatchIcon, matchOk)
      if (confirmErr && p2.length > 0) {
        confirmErr.hidden = p1 === p2
      }
      return { lenOk: lenOk, matchOk: matchOk }
    }

    if (passEl) passEl.addEventListener('input', checkRules)
    if (confirmEl) confirmEl.addEventListener('input', checkRules)

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault()
        var tokenVal = tokenEl ? tokenEl.value.trim() : ''
        var tokenValid = tokenVal.length >= 6 && tokenVal.toLowerCase() !== 'expired'
        if (tokenErr) tokenErr.hidden = tokenValid

        var state = checkRules()
        if (confirmErr) confirmErr.hidden = state.matchOk || (passEl.value === '' && confirmEl.value === '')

        if (!tokenValid && tokenEl) {
          tokenEl.focus()
          return
        }
        if (!state.lenOk && passEl) {
          passEl.focus()
          return
        }
        if (!state.matchOk && confirmEl) {
          if (confirmErr) confirmErr.hidden = false
          confirmEl.focus()
          return
        }

        // Clear fields and show success panel, removing back link
        if (tokenEl) tokenEl.value = ''
        if (passEl) passEl.value = ''
        if (confirmEl) confirmEl.value = ''
        if (backLinkRow) backLinkRow.hidden = true
        if (resetCard) resetCard.hidden = true
        if (successPanel) successPanel.hidden = false
      })
    }
  })()
}
