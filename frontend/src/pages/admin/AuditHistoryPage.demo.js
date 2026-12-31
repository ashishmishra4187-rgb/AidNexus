// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const subjectInput = document.getElementById('subject-id-input')
    const lookupForm = document.getElementById('lookup-form')
    const timelineContainer = document.getElementById('timeline-container')
    const stateMalformed = document.getElementById('state-malformed')
    const stateEmpty = document.getElementById('state-empty')
    const stateDenied = document.getElementById('state-denied')
    const variantBtns = document.querySelectorAll('[data-audit-variant]')
    const deeplinkBtns = document.querySelectorAll('[data-deeplink]')

    const subjectTypeBadge = document.getElementById('subject-type-badge')
    const subjectHeading = document.getElementById('subject-heading')
    const subjectSubtitle = document.getElementById('subject-subtitle')
    const backToRecordLink = document.getElementById('back-to-record-link')
    const copyRefBtn = document.getElementById('copy-ref-btn')
    const copyRefLabel = document.getElementById('copy-ref-label')

    let currentFullRef = 'alloc_8f92c1b0-4e3a-4d1f-9a22-7c81e0a40100'

    function clearAllStates() {
      timelineContainer.hidden = true
      stateMalformed.hidden = true
      stateEmpty.hidden = true
      stateDenied.hidden = true
    }

    function setVariantButtons(activeKey) {
      variantBtns.forEach((btn) => {
        const active = btn.dataset.auditVariant === activeKey
        btn.setAttribute('aria-pressed', active ? 'true' : 'false')
        btn.classList.toggle('border-light-primary', active)
        btn.classList.toggle('bg-light-primary-container', active)
        btn.classList.toggle('text-light-on-primary-container', active)
        btn.classList.toggle('border-light-outline-variant', !active)
        btn.classList.toggle('bg-light-surface', !active)
      })
    }

    function showVariant(key) {
      // Remove previous timeline immediately so it cannot be attributed to another subject
      clearAllStates()
      setVariantButtons(key)

      if (key === 'malformed') {
        subjectInput.value = 'invalid@@id'
        stateMalformed.hidden = false
      } else if (key === 'empty') {
        subjectInput.value = 'R-999'
        stateEmpty.hidden = false
      } else if (key === 'denied') {
        subjectInput.value = 'ORG-001'
        stateDenied.hidden = false
      } else {
        subjectInput.value = 'AL-401'
        subjectTypeBadge.textContent = 'Allocation'
        subjectHeading.textContent = 'AL-401'
        subjectSubtitle.textContent = '60 L Drinking water · East Depot → R-104 (Civil Lines)'
        backToRecordLink.href = '/allocation-decisions'
        currentFullRef = 'alloc_8f92c1b0-4e3a-4d1f-9a22-7c81e0a40100'
        timelineContainer.hidden = false
      }
    }

    variantBtns.forEach((btn) => {
      btn.addEventListener('click', () => showVariant(btn.dataset.auditVariant))
    })

    deeplinkBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deeplink
        clearAllStates()
        subjectInput.value = id
        if (id === 'R-104') {
          subjectTypeBadge.textContent = 'Request'
          subjectHeading.textContent = 'R-104'
          subjectSubtitle.textContent = '100 L Drinking water · 50 people · Civil Lines (High urgency)'
          backToRecordLink.href = '/request-review'
          currentFullRef = 'req_4b12e9d0-112a-4c9e-8b33-9f102a104000'
        } else {
          subjectTypeBadge.textContent = 'Allocation'
          subjectHeading.textContent = 'AL-401'
          subjectSubtitle.textContent = '60 L Drinking water · East Depot → R-104 (Civil Lines)'
          backToRecordLink.href = '/allocation-decisions'
          currentFullRef = 'alloc_8f92c1b0-4e3a-4d1f-9a22-7c81e0a40100'
        }
        timelineContainer.hidden = false
      })
    })

    lookupForm.addEventListener('submit', (e) => {
      e.preventDefault()
      clearAllStates()
      const val = subjectInput.value.trim().toUpperCase()
      if (!/^(R|AL|D|ORG)-\d+$/.test(val)) {
        stateMalformed.hidden = false
        return
      }
      if (val === 'R-999') {
        stateEmpty.hidden = false
        return
      }
      if (val === 'ORG-001') {
        stateDenied.hidden = false
        return
      }
      subjectHeading.textContent = val
      subjectTypeBadge.textContent = val.startsWith('R-') ? 'Request' : 'Allocation'
      timelineContainer.hidden = false
    })

    copyRefBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentFullRef).catch(() => {})
      }
      copyRefLabel.textContent = 'Copied'
      events.setTimeout(() => {
        copyRefLabel.textContent = 'Copy reference'
      }, 1800)
    })

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer')
    document.getElementById('mobile-menu-open').addEventListener('click', () => {
      drawer.hidden = false
    })
    document.getElementById('mobile-menu-close').addEventListener('click', () => {
      drawer.hidden = true
    })
    document.getElementById('mobile-drawer-backdrop').addEventListener('click', () => {
      drawer.hidden = true
    })
    events.listen('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) drawer.hidden = true
    })
  })()
}
