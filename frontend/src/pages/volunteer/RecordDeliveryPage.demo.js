// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const EXPECTED = 60
    let currentOutcome = 'full'
    let submitted = false

    const outcomeBtns = document.querySelectorAll('.outcome-btn')
    const qtySection = document.getElementById('quantity-section')
    const failedSection = document.getElementById('failed-zero-section')
    const qtyInput = document.getElementById('delivered-qty-input')
    const computedText = document.getElementById('computed-result-text')
    const qtyError = document.getElementById('qty-validation-error')

    const reviewBtn = document.getElementById('review-handover-btn')
    const reviewSheet = document.getElementById('review-sheet')
    const reviewBadge = document.getElementById('review-outcome-badge')
    const reviewSummary = document.getElementById('review-computed-summary')
    const confirmSubmitBtn = document.getElementById('confirm-submit-btn')
    const editBtn = document.getElementById('edit-handover-btn')

    function computeSummary() {
      if (currentOutcome === 'failed') {
        return '0 L handed over. 60 L undelivered.'
      }
      const val = parseInt(qtyInput.value, 10)
      if (currentOutcome === 'full') {
        return '60 L handed over. Full expected load delivered.'
      }
      if (isNaN(val) || qtyInput.value.trim() === '') {
        return 'Enter the actual count handed over (1–59 L).'
      }
      const missing = EXPECTED - val
      if (val > 0 && val < EXPECTED) {
        return val + ' L handed over. ' + missing + ' L still missing from this load.'
      }
      return 'Enter a whole number between 1 and 59 L for Partial.'
    }

    function validateCurrent() {
      qtyError.hidden = true
      if (currentOutcome === 'failed') return true
      const val = Number(qtyInput.value)
      if (!Number.isInteger(val)) {
        qtyError.textContent = 'Enter a whole number in litres.'
        qtyError.hidden = false
        return false
      }
      if (currentOutcome === 'full' && val !== EXPECTED) {
        qtyError.textContent = 'Full delivery requires the full 60 L.'
        qtyError.hidden = false
        return false
      }
      if (currentOutcome === 'partial' && (qtyInput.value.trim() === '' || val <= 0 || val >= EXPECTED)) {
        qtyError.textContent = 'Partial delivery requires a positive amount less than 60 L.'
        qtyError.hidden = false
        return false
      }
      return true
    }

    outcomeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentOutcome = btn.dataset.outcome
        outcomeBtns.forEach(function (b) {
          const active = b.dataset.outcome === currentOutcome
          b.setAttribute('aria-checked', active ? 'true' : 'false')
          b.className = active
            ? 'outcome-btn min-h-2xl px-sm py-sm rounded-md border-2 border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
            : 'outcome-btn min-h-2xl px-sm py-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
        })

        reviewSheet.hidden = true
        reviewBtn.hidden = false
        qtyError.hidden = true

        if (currentOutcome === 'full') {
          qtySection.hidden = false
          failedSection.hidden = true
          qtyInput.value = '60'
          qtyInput.readOnly = true
        } else if (currentOutcome === 'partial') {
          qtySection.hidden = false
          failedSection.hidden = true
          qtyInput.value = ''
          qtyInput.placeholder = '45'
          qtyInput.readOnly = false
          qtyInput.focus()
        } else {
          qtySection.hidden = true
          failedSection.hidden = false
        }
        computedText.textContent = computeSummary()
      })
    })

    if (qtyInput) {
      qtyInput.addEventListener('input', function () {
        qtyError.hidden = true
        computedText.textContent = computeSummary()
      })
    }

    if (reviewBtn) {
      reviewBtn.addEventListener('click', function () {
        if (!validateCurrent()) return
        reviewBadge.textContent =
          currentOutcome === 'full' ? 'Full' : currentOutcome === 'partial' ? 'Partial' : 'Failed'
        reviewSummary.textContent = computeSummary()
        reviewSheet.hidden = false
        reviewBtn.hidden = true
        confirmSubmitBtn.focus()
      })
    }

    if (editBtn) {
      editBtn.addEventListener('click', function () {
        reviewSheet.hidden = true
        reviewBtn.hidden = false
        reviewBtn.focus()
      })
    }

    if (confirmSubmitBtn) {
      confirmSubmitBtn.addEventListener('click', function () {
        if (submitted) return
        submitted = true
        confirmSubmitBtn.disabled = true
        confirmSubmitBtn.textContent = 'Handover submitted'
        editBtn.hidden = true
      })
    }
  })()
}
