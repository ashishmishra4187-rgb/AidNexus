// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const resourceSelect = document.getElementById('resource-select')
    const amountInput = document.getElementById('amount-input')
    const peopleInput = document.getElementById('people-input')
    const streetInput = document.getElementById('street-input')
    const coordsInput = document.getElementById('coords-input')
    const unitBadge = document.getElementById('unit-badge')
    const urgencyBtns = document.querySelectorAll('.urgency-btn')

    const previewNeed = document.getElementById('preview-need')
    const previewPeople = document.getElementById('preview-people')
    const previewUrgency = document.getElementById('preview-urgency')
    const previewLocation = document.getElementById('preview-location')
    const previewCoords = document.getElementById('preview-coords')

    const saveDraftBtn = document.getElementById('save-draft-btn')
    const reviewSyncBtn = document.getElementById('review-sync-btn')
    const savedStatus = document.getElementById('draft-saved-status')
    const savedText = document.getElementById('draft-saved-text')
    const storageFull = document.getElementById('variant-storage-full')

    let currentUrgency = 'High'

    function syncPreview() {
      const opt = resourceSelect.options[resourceSelect.selectedIndex]
      const unit = opt.dataset.unit || 'L'
      unitBadge.textContent = unit
      previewNeed.textContent = (amountInput.value || '0') + ' ' + unit + ' · ' + opt.value
      previewPeople.textContent = peopleInput.value || '0'
      previewUrgency.textContent = currentUrgency
      previewLocation.textContent = streetInput.value || 'Location pending'
      previewCoords.textContent = coordsInput.value || ''
    }

    resourceSelect.addEventListener('change', syncPreview)
    amountInput.addEventListener('input', syncPreview)
    peopleInput.addEventListener('input', syncPreview)
    streetInput.addEventListener('input', syncPreview)
    coordsInput.addEventListener('input', syncPreview)

    urgencyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentUrgency = btn.dataset.urgency
        urgencyBtns.forEach(function (b) {
          const active = b.dataset.urgency === currentUrgency
          b.setAttribute('aria-checked', active ? 'true' : 'false')
          b.className = active
            ? 'urgency-btn min-h-2xl px-sm rounded-md border-2 border-light-primary bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
            : 'urgency-btn min-h-2xl px-sm rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
        })
        syncPreview()
      })
    })

    function saveDraft() {
      try {
        localStorage.setItem(
          'aidnexus_op_fld_2026_084',
          JSON.stringify({
            opId: 'OP-FLD-2026-084',
            submitter: 'Rohan Verma',
            resource: resourceSelect.value,
            amount: amountInput.value,
            people: peopleInput.value,
            urgency: currentUrgency,
            street: streetInput.value,
            coords: coordsInput.value,
          }),
        )
        savedText.textContent = 'Last saved at 14:25'
        savedStatus.hidden = false
        storageFull.hidden = true
      } catch {
        storageFull.hidden = false
      }
    }

    if (saveDraftBtn) {
      saveDraftBtn.addEventListener('click', saveDraft)
    }

    if (reviewSyncBtn) {
      reviewSyncBtn.addEventListener('click', function () {
        saveDraft()
      })
    }
  })()
}
