// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const loadKg = 60
    const volunteerRadios = document.querySelectorAll('input[name="volunteer"]')
    const vehicleRadios = document.querySelectorAll('input[name="vehicle"]:not(:disabled)')
    const slipAllocation = document.getElementById('slip-allocation')
    const slipVolunteer = document.getElementById('slip-volunteer')
    const slipVehicle = document.getElementById('slip-vehicle')
    const capacityRatioLabel = document.getElementById('capacity-ratio-label')
    const capacityRemainingLabel = document.getElementById('capacity-remaining-label')
    const capacityBarFill = document.getElementById('capacity-bar-fill')
    const assignBtn = document.getElementById('assign-delivery-btn')
    const assignDisabledReason = document.getElementById('assign-disabled-reason')
    const panelSuccess = document.getElementById('panel-success-d61')
    const successSummaryLine = document.getElementById('success-summary-line')
    const bannerVehicleTaken = document.getElementById('banner-vehicle-taken')
    const bannerMissingAcceptance = document.getElementById('banner-missing-acceptance')
    const loadStatusBadge = document.getElementById('load-status-badge')
    const allocRefDisplay = document.getElementById('alloc-ref-display')
    const stateBtns = document.querySelectorAll('[data-state-btn]')



    function getSelectedVolunteer() {
      const checked = document.querySelector('input[name="volunteer"]:checked')
      return checked ? checked.value : 'Priya Sharma'
    }

    function getSelectedVehicle() {
      const checked = document.querySelector('input[name="vehicle"]:checked')
      if (!checked) {
        return { reg: 'DL-01-AN-402', type: 'Pickup van', cap: 500 }
      }
      return {
        reg: checked.value,
        type: checked.dataset.type || 'Pickup van',
        cap: Number(checked.dataset.capacity || 500),
      }
    }

    function updateSlipAndCapacity() {
      const vol = getSelectedVolunteer()
      const veh = getSelectedVehicle()
      const remaining = Math.max(0, veh.cap - loadKg)
      const pct = Math.min(100, Math.round((loadKg / veh.cap) * 100))

      slipVolunteer.textContent = vol
      slipVehicle.textContent = `${veh.reg} · ${veh.type} (${remaining} kg remaining)`
      capacityRatioLabel.textContent = `${loadKg} kg / ${veh.cap} kg`
      capacityRemainingLabel.textContent = `${remaining} kg remaining`
      capacityBarFill.style.width = `${pct}%`

      // Highlight active volunteer & vehicle cards
      volunteerRadios.forEach((r) => {
        const card = r.closest('label')
        if (!card) return
        if (r.checked) {
          card.classList.add('border-light-primary', 'bg-light-primary-container/30')
          card.classList.remove('border-light-outline-variant', 'bg-light-surface')
        } else {
          card.classList.remove('border-light-primary', 'bg-light-primary-container/30')
          card.classList.add('border-light-outline-variant', 'bg-light-surface')
        }
      })

      vehicleRadios.forEach((r) => {
        const card = r.closest('label')
        if (!card) return
        if (r.checked) {
          card.classList.add('border-light-primary', 'bg-light-primary-container/30')
          card.classList.remove('border-light-outline-variant', 'bg-light-surface')
        } else {
          card.classList.remove('border-light-primary', 'bg-light-primary-container/30')
          card.classList.add('border-light-outline-variant', 'bg-light-surface')
        }
      })
    }

    function applyState(state) {

      panelSuccess.hidden = true
      bannerVehicleTaken.hidden = state !== 'vehicle-taken'
      bannerMissingAcceptance.hidden = state !== 'unaccepted'

      stateBtns.forEach((btn) => {
        const active = btn.dataset.stateBtn === state
        btn.setAttribute('aria-pressed', active ? 'true' : 'false')
        if (active) {
          btn.classList.add(
            'border-light-primary',
            'bg-light-primary-container',
            'text-light-on-primary-container',
          )
          btn.classList.remove('border-light-outline-variant', 'bg-light-surface', 'text-light-on-surface')
        } else {
          btn.classList.remove(
            'border-light-primary',
            'bg-light-primary-container',
            'text-light-on-primary-container',
          )
          btn.classList.add('border-light-outline-variant', 'bg-light-surface', 'text-light-on-surface')
        }
      })

      if (state === 'unaccepted') {
        allocRefDisplay.textContent = 'A-62'
        slipAllocation.textContent = 'A-62 (Reserved — awaiting acceptance)'
        loadStatusBadge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm'
        loadStatusBadge.innerHTML =
          '<span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">schedule</span><span>Reserved</span>'
        assignBtn.disabled = true
        assignDisabledReason.hidden = false
      } else if (state === 'vehicle-taken') {
        allocRefDisplay.textContent = 'A-61'
        slipAllocation.textContent = 'A-61 (Accepted)'
        loadStatusBadge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm'
        loadStatusBadge.innerHTML =
          '<span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">check_circle</span><span>Accepted</span>'
        assignBtn.disabled = true
        assignDisabledReason.hidden = false
      } else {
        allocRefDisplay.textContent = 'A-61'
        slipAllocation.textContent = 'A-61 (Accepted)'
        loadStatusBadge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm'
        loadStatusBadge.innerHTML =
          '<span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">check_circle</span><span>Accepted</span>'
        assignBtn.disabled = false
        assignDisabledReason.hidden = true
      }
    }

    volunteerRadios.forEach((r) => r.addEventListener('change', updateSlipAndCapacity))
    vehicleRadios.forEach((r) => r.addEventListener('change', updateSlipAndCapacity))

    stateBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyState(btn.dataset.stateBtn))
    })

    document.getElementById('banner-refresh-btn').addEventListener('click', () => applyState('ready'))
    document.getElementById('refresh-choices-header').addEventListener('click', () => applyState('ready'))

    assignBtn.addEventListener('click', () => {
      if (assignBtn.disabled) return
      const vol = getSelectedVolunteer()
      const veh = getSelectedVehicle()
      successSummaryLine.textContent = `A-61 (60 L Drinking water, 60 kg) from East Depot to Civil Lines (R-104) assigned to ${vol} in ${veh.reg}.`
      panelSuccess.hidden = false
      panelSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })

    document.getElementById('reset-to-assign-btn').addEventListener('click', () => {
      panelSuccess.hidden = true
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

    updateSlipAndCapacity()
  })()
}
