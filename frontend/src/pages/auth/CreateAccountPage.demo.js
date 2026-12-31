// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var form = document.getElementById('create-form')
    var card = document.getElementById('create-account-card')
    var successPanel = document.getElementById('success-panel')
    var emailEl = document.getElementById('email')
    var emailErr = document.getElementById('email-error')
    var passEl = document.getElementById('password')
    var confirmEl = document.getElementById('confirm-password')
    var confirmErr = document.getElementById('confirm-error')
    var capsHint = document.getElementById('capslock-hint')
    var ruleLen = document.getElementById('rule-length')
    var ruleLenIcon = document.getElementById('rule-length-icon')
    var ruleSpaces = document.getElementById('rule-spaces')
    var ruleSpacesIcon = document.getElementById('rule-spaces-icon')
    var submitBtn = document.getElementById('create-submit')
    var submitLabel = document.getElementById('create-submit-label')
    var togglePass = document.getElementById('toggle-password')
    var togglePassIcon = document.getElementById('toggle-password-icon')
    var toggleConfirm = document.getElementById('toggle-confirm')
    var toggleConfirmIcon = document.getElementById('toggle-confirm-icon')
    var confirmBlurred = false
    var submittedOnce = false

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

    setupToggle(togglePass, passEl, togglePassIcon, 'Show password', 'Hide password')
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

    function validateRules() {
      var val = passEl ? passEl.value : ''
      var lenOk = val.length >= 8 && val.length <= 16
      var spacesOk = val.length > 0 && val === val.trim()
      updateRule(ruleLen, ruleLenIcon, lenOk)
      updateRule(ruleSpaces, ruleSpacesIcon, spacesOk)
      return lenOk && spacesOk
    }

    function validatePair() {
      if (!confirmBlurred) return true
      var p1 = passEl ? passEl.value : ''
      var p2 = confirmEl ? confirmEl.value : ''
      var match = p1 === p2
      if (confirmErr) confirmErr.hidden = match
      return match
    }

    function validateEmail() {
      var val = emailEl ? emailEl.value.trim() : ''
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
      if (emailErr) emailErr.hidden = valid
      return valid
    }

    function checkCaps(e) {
      if (!capsHint || typeof e.getModifierState !== 'function') return
      capsHint.hidden = !e.getModifierState('CapsLock')
    }

    if (passEl) {
      passEl.addEventListener('input', function () {
        validateRules()
        if (confirmBlurred) validatePair()
      })
      passEl.addEventListener('keydown', checkCaps)
      passEl.addEventListener('keyup', checkCaps)
    }

    if (confirmEl) {
      confirmEl.addEventListener('blur', function () {
        confirmBlurred = true
        validatePair()
      })
      confirmEl.addEventListener('input', function () {
        if (confirmBlurred) validatePair()
      })
      confirmEl.addEventListener('keydown', checkCaps)
      confirmEl.addEventListener('keyup', checkCaps)
    }

    if (emailEl) {
      emailEl.addEventListener('blur', function () {
        if (emailEl.value.trim().length > 0) validateEmail()
      })
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault()
        if (submittedOnce) return
        confirmBlurred = true
        var emailOk = validateEmail()
        var rulesOk = validateRules()
        var pairOk = validatePair()
        if (!emailOk || !rulesOk || !pairOk) return

        submittedOnce = true
        if (submitBtn && submitLabel) {
          submitBtn.disabled = true
          submitLabel.textContent = 'Creating account...'
        }
        events.setTimeout(function () {
          if (card) card.hidden = true
          if (successPanel) successPanel.hidden = false
        }, 400)
      })
    }
  })()
}
