// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const menuToggle = document.getElementById('comparison-menu-toggle')
    const menuDropdown = document.getElementById('comparison-menu-dropdown')
    const methodToggleBtn = document.getElementById('method-toggle-btn')
    const methodPanel = document.getElementById('method-details-panel')
    const methodIcon = document.getElementById('method-toggle-icon')

    const variantBtns = document.querySelectorAll('.variant-btn')
    const savedContent = document.getElementById('saved-comparison-content')
    const unavailableState = document.getElementById('unavailable-state')
    const restoreSavedBtn = document.getElementById('restore-saved-btn')

    function setMethodOpen(open) {
      methodPanel.hidden = !open
      methodToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
      methodIcon.textContent = open ? 'expand_less' : 'expand_more'
    }

    function applyVariant(variant) {
      variantBtns.forEach((btn) => {
        const active = btn.dataset.variant === variant
        btn.setAttribute('aria-pressed', active ? 'true' : 'false')
        btn.classList.toggle('border-light-primary', active)
        btn.classList.toggle('bg-light-primary-container', active)
        btn.classList.toggle('text-light-on-primary-container', active)
        btn.classList.toggle('border-light-outline-variant', !active)
        btn.classList.toggle('bg-light-surface', !active)
        btn.classList.toggle('text-light-on-surface', !active)
      })

      if (variant === 'unavailable') {
        savedContent.hidden = true
        unavailableState.hidden = false
      } else {
        unavailableState.hidden = true
        savedContent.hidden = false
        setMethodOpen(variant === 'method')
      }
    }

    variantBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyVariant(btn.dataset.variant))
    })

    restoreSavedBtn.addEventListener('click', () => applyVariant('saved'))

    methodToggleBtn.addEventListener('click', () => {
      const isOpen = !methodPanel.hidden
      setMethodOpen(!isOpen)
    })

    menuToggle.addEventListener('click', () => {
      const open = menuDropdown.hidden
      menuDropdown.hidden = !open
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    })

    events.listen('keydown', (e) => {
      if (e.key === 'Escape') {
        menuDropdown.hidden = true
        menuToggle.setAttribute('aria-expanded', 'false')
      }
    })
  })()
}
