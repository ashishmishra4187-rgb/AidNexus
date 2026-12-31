// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const checkVehicle = document.getElementById('check-vehicle')
    const checkLoad = document.getElementById('check-load')
    const reasonText = document.getElementById('dispatch-disabled-reason')
    const markDispatchedBtn = document.getElementById('mark-dispatched-btn')
    const fixedDispatchBar = document.getElementById('fixed-dispatch-bar')

    const checklistSection = document.getElementById('stage-assigned-checklist')
    const dispatchedPanel = document.getElementById('stage-dispatched-panel')
    const startTransitBtn = document.getElementById('start-transit-btn')

    const confirmPanel = document.getElementById('confirm-action-panel')
    const confirmTitle = document.getElementById('confirm-action-title')
    const confirmBody = document.getElementById('confirm-action-body')
    const confirmYes = document.getElementById('confirm-action-yes')
    const confirmCancel = document.getElementById('confirm-action-cancel')

    const statusBadge = document.getElementById('header-status-badge')
    const statusText = document.getElementById('header-status-text')

    let pendingAction = null

    function syncChecklistState() {
      const ready = checkVehicle.checked && checkLoad.checked
      markDispatchedBtn.disabled = !ready
      reasonText.hidden = ready

      if (ready) {
        markDispatchedBtn.className =
          'w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
      } else {
        markDispatchedBtn.className =
          'w-full inline-flex items-center justify-center gap-sm min-h-2xl px-lg rounded-md bg-light-surface-muted text-light-on-surface-variant border border-light-outline-variant font-label text-label-lg cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
      }
    }

    if (checkVehicle && checkLoad) {
      checkVehicle.addEventListener('change', syncChecklistState)
      checkLoad.addEventListener('change', syncChecklistState)
    }

    if (markDispatchedBtn) {
      markDispatchedBtn.addEventListener('click', function () {
        if (markDispatchedBtn.disabled) return
        pendingAction = 'dispatch'
        confirmTitle.textContent = 'Confirm dispatch of D-61?'
        confirmBody.textContent = 'Vehicle DEMO-07 · 60 L drinking water · 0 L delivered.'
        confirmYes.textContent = 'Confirm dispatch'
        confirmPanel.hidden = false
        confirmYes.focus()
      })
    }

    if (startTransitBtn) {
      startTransitBtn.addEventListener('click', function () {
        pendingAction = 'transit'
        confirmTitle.textContent = 'Start transit for D-61?'
        confirmBody.textContent = 'Departing East Depot for Yamuna Vihar · 0 L delivered.'
        confirmYes.textContent = 'Confirm start transit'
        confirmPanel.hidden = false
        confirmYes.focus()
      })
    }

    if (confirmCancel) {
      confirmCancel.addEventListener('click', function () {
        confirmPanel.hidden = true
        pendingAction = null
      })
    }

    if (confirmYes) {
      confirmYes.addEventListener('click', function () {
        confirmPanel.hidden = true
        if (pendingAction === 'dispatch') {
          checklistSection.hidden = true
          fixedDispatchBar.hidden = true
          dispatchedPanel.hidden = false
          statusText.textContent = 'Dispatched'
          statusBadge.className =
            'inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md border border-light-primary/25 shrink-0'
        } else if (pendingAction === 'transit') {
          statusText.textContent = 'In transit'
          startTransitBtn.disabled = true
          startTransitBtn.textContent = 'Transit started'
        }
        pendingAction = null
      })
    }
  })()
}
