// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const stateBtns = document.querySelectorAll('[data-launcher-state]')
    const envStatusPill = document.getElementById('env-status-pill')
    const bannerLoading = document.getElementById('banner-loading')
    const bannerFailed = document.getElementById('banner-failed')
    const launchBtn = document.getElementById('launch-primary-btn')
    const continueLink = document.getElementById('continue-exercise-link')

    const resetMenuToggle = document.getElementById('reset-menu-toggle')
    const resetMenuDropdown = document.getElementById('reset-menu-dropdown')
    const openResetConfirmBtn = document.getElementById('open-reset-confirm-btn')
    const resetConfirmPanel = document.getElementById('reset-confirm-panel')

    function applyLauncherState(state) {
      stateBtns.forEach((btn) => {
        const active = btn.dataset.launcherState === state
        btn.setAttribute('aria-pressed', active ? 'true' : 'false')
        btn.classList.toggle('border-light-primary', active)
        btn.classList.toggle('bg-light-primary-container', active)
        btn.classList.toggle('text-light-on-primary-container', active)
        btn.classList.toggle('border-light-outline-variant', !active)
        btn.classList.toggle('bg-light-surface', !active)
      })

      bannerLoading.hidden = state !== 'loading'
      bannerFailed.hidden = state !== 'failed'

      if (state === 'loading') {
        envStatusPill.textContent = 'Status: Loading fixtures'
        launchBtn.hidden = false
        launchBtn.disabled = true
        continueLink.hidden = true
      } else if (state === 'ready') {
        envStatusPill.textContent = 'Status: Ready · Demo loaded'
        launchBtn.hidden = true
        continueLink.hidden = false
      } else if (state === 'failed') {
        envStatusPill.textContent = 'Status: Setup failed'
        launchBtn.hidden = false
        launchBtn.disabled = false
        continueLink.hidden = true
      } else {
        envStatusPill.textContent = 'Status: Ready to load'
        launchBtn.hidden = false
        launchBtn.disabled = false
        continueLink.hidden = true
      }
    }

    stateBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyLauncherState(btn.dataset.launcherState))
    })

    launchBtn.addEventListener('click', () => {
      applyLauncherState('loading')
      events.setTimeout(() => applyLauncherState('ready'), 450)
    })

    document.getElementById('retry-load-btn').addEventListener('click', () => applyLauncherState('ready'))

    // Mobile map collapse toggle
    const toggleMapBtn = document.getElementById('toggle-mobile-map')
    const toggleMapLabel = document.getElementById('toggle-mobile-map-label')
    const mapBody = document.getElementById('map-thumbnail-body')
    toggleMapBtn.addEventListener('click', () => {
      const expanded = toggleMapBtn.getAttribute('aria-expanded') === 'true'
      toggleMapBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true')
      mapBody.classList.toggle('hidden', expanded)
      toggleMapLabel.textContent = expanded ? 'Show map preview' : 'Hide map preview'
    })

    // Reset menu & confirmation
    resetMenuToggle.addEventListener('click', () => {
      const open = resetMenuDropdown.hidden
      resetMenuDropdown.hidden = !open
      resetMenuToggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    })

    openResetConfirmBtn.addEventListener('click', () => {
      resetMenuDropdown.hidden = true
      resetMenuToggle.setAttribute('aria-expanded', 'false')
      resetConfirmPanel.hidden = false
    })

    document.getElementById('cancel-reset-btn').addEventListener('click', () => {
      resetConfirmPanel.hidden = true
    })

    document.getElementById('confirm-reset-btn').addEventListener('click', () => {
      resetConfirmPanel.hidden = true
      applyLauncherState('prelaunch')
    })

    events.listen('keydown', (e) => {
      if (e.key === 'Escape') {
        resetMenuDropdown.hidden = true
        resetConfirmPanel.hidden = true
      }
    })
  })()
}
