// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var mobileNavToggle = document.getElementById('mobile-nav-toggle')
    var mobileNav = document.getElementById('mobile-workspace-nav')
    var form = document.getElementById('register-org-form')
    var nameInput = document.getElementById('org-name-input')
    var charRemaining = document.getElementById('char-remaining')
    var nameError = document.getElementById('org-name-error')
    var previewName = document.getElementById('preview-org-name')
    var submitBtn = document.getElementById('submit-org-btn')

    var mainFlow = document.getElementById('main-registration-flow')
    var successPanel = document.getElementById('variant-success')
    var successOrgName = document.getElementById('success-org-name')
    var copyRefBtn = document.getElementById('copy-ref-btn')
    var copyFeedback = document.getElementById('copy-feedback')

    var hasSubmitted = false

    mobileNavToggle.addEventListener('click', function () {
      var expanded = mobileNavToggle.getAttribute('aria-expanded') === 'true'
      mobileNavToggle.setAttribute('aria-expanded', String(!expanded))
      mobileNav.hidden = expanded
    })

    function updatePreviewAndCount() {
      var raw = nameInput.value
      var remaining = 150 - raw.length
      charRemaining.textContent =
        remaining + (remaining === 1 ? ' character remaining' : ' characters remaining')

      if (remaining <= 20) {
        charRemaining.classList.add('text-high')
        charRemaining.classList.remove('text-light-on-surface-variant')
      } else {
        charRemaining.classList.remove('text-high')
        charRemaining.classList.add('text-light-on-surface-variant')
      }

      if (raw.trim().length === 0) {
        previewName.textContent = 'Organization name'
      } else {
        previewName.textContent = raw
      }

      if (!nameError.hidden && raw.trim().length > 0) {
        nameError.hidden = true
        nameInput.removeAttribute('aria-invalid')
      }
    }

    nameInput.addEventListener('input', updatePreviewAndCount)

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      if (hasSubmitted) return

      var trimmed = nameInput.value.trim()
      if (!trimmed) {
        nameError.hidden = false
        nameInput.setAttribute('aria-invalid', 'true')
        nameInput.focus()
        return
      }

      hasSubmitted = true
      submitBtn.disabled = true
      submitBtn.classList.add('opacity-60', 'cursor-not-allowed')

      successOrgName.textContent = trimmed
      mainFlow.hidden = true
      successPanel.hidden = false
    })

    copyRefBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('ORG-412').catch(function () {})
      }
      copyFeedback.hidden = false
      events.setTimeout(function () {
        copyFeedback.hidden = true
      }, 2000)
    })
  })()
}
