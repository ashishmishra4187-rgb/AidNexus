// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const closures = [
      {
        id: 'c-depot',
        road: 'Depot Road',
        coords: '28.6745° N, 77.2412° E',
        reportedAt: '14:22 IST',
        blockedPair: 'East Depot to R-104',
        x: 256,
        y: 196,
      },
      {
        id: 'c-ring',
        road: 'Ring Road North',
        coords: '28.6890° N, 77.2190° E',
        reportedAt: '13:45 IST',
        blockedPair: null,
        x: 185,
        y: 90,
      },
      {
        id: 'c-civil',
        road: 'Civil Lines Culvert',
        coords: '28.6812° N, 77.2260° E',
        reportedAt: '12:10 IST',
        blockedPair: null,
        x: 353,
        y: 150,
      },
    ]

    let selectedId = 'c-depot'

    const listEl = document.getElementById('closures-list')
    const countEl = document.getElementById('closures-count')
    const pinsLayer = document.getElementById('closure-pins-layer')
    const mapSelectedLabel = document.getElementById('map-selected-label')
    const selectedSubtitle = document.getElementById('selected-closure-subtitle')

    const warehouseSelect = document.getElementById('warehouse-select')
    const requestSelect = document.getElementById('request-select')
    const pairPreviewText = document.getElementById('pair-preview-text')

    const recordedBanner = document.getElementById('closure-recorded-banner')
    const linkErrorBanner = document.getElementById('link-error-banner')
    const linkSuccessBanner = document.getElementById('link-success-banner')
    const linkSuccessText = document.getElementById('link-success-text')

    const removeModal = document.getElementById('remove-closure-modal')
    const removeModalBody = document.getElementById('remove-modal-body')
    const removeModalRoad = document.getElementById('remove-modal-road')
    const removeModalCoords = document.getElementById('remove-modal-coords')

    function getSelected() {
      return closures.find((c) => c.id === selectedId) || closures[0] || null
    }

    function renderClosures() {
      countEl.textContent = closures.length + ' active'
      if (closures.length === 0) {
        listEl.innerHTML =
          '<div class="p-md font-body text-body-md text-light-on-surface-variant">No active road closures recorded.</div>'
        return
      }

      listEl.innerHTML = closures
        .map((c) => {
          const isSelected = c.id === selectedId
          const linkBadge = c.blockedPair
            ? '<span class="shrink-0 inline-flex items-center px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm font-semibold whitespace-nowrap">' +
              c.blockedPair +
              '</span>'
            : '<span class="shrink-0 inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">No link blocked</span>'

          return (
            '<div class="px-md py-md flex items-center justify-between gap-md ' +
            (isSelected ? 'bg-light-primary-container' : 'bg-light-surface hover:bg-light-surface-ground') +
            '">' +
            '<button type="button" role="option" aria-selected="' +
            isSelected +
            '" data-select-closure="' +
            c.id +
            '" class="flex-1 min-w-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md">' +
            '<div class="flex items-center gap-sm flex-wrap">' +
            '<span class="font-label text-label-md text-light-on-surface font-semibold">' +
            c.road +
            '</span>' +
            '<span class="font-label text-label-sm text-light-on-surface-variant tabular-nums">Reported ' +
            c.reportedAt +
            '</span>' +
            '</div>' +
            '<div class="mt-xs font-body text-body-md text-light-on-surface-variant tabular-nums">' +
            c.coords +
            '</div>' +
            '</button>' +
            '<div class="flex items-center gap-sm shrink-0">' +
            linkBadge +
            '</div>' +
            '</div>'
          )
        })
        .join('')

      listEl.querySelectorAll('[data-select-closure]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedId = btn.getAttribute('data-select-closure')
          syncSelected()
        })
      })
    }

    function renderMapPins() {
      pinsLayer.innerHTML = closures
        .map((c) => {
          const isSelected = c.id === selectedId
          return (
            '<g data-pin-closure="' +
            c.id +
            '" class="cursor-pointer">' +
            (isSelected
              ? '<circle cx="' +
                c.x +
                '" cy="' +
                c.y +
                '" r="18" fill="none" stroke="#102D40" stroke-width="2"/>'
              : '') +
            '<rect x="' +
            (c.x - 11) +
            '" y="' +
            (c.y - 8) +
            '" width="22" height="16" rx="3" fill="url(#closure-stripes)" stroke="#8E1214" stroke-width="' +
            (isSelected ? '2.5' : '1.5') +
            '"/>' +
            '</g>'
          )
        })
        .join('')

      pinsLayer.querySelectorAll('[data-pin-closure]').forEach((pin) => {
        pin.addEventListener('click', () => {
          selectedId = pin.getAttribute('data-pin-closure')
          syncSelected()
        })
      })
    }

    function syncSelected() {
      const sel = getSelected()
      if (sel) {
        mapSelectedLabel.textContent = 'Selected: ' + sel.road
        selectedSubtitle.textContent = sel.road + ' · ' + sel.coords
      } else {
        mapSelectedLabel.textContent = 'No closure selected'
        selectedSubtitle.textContent = 'Select or report a closure'
      }
      renderClosures()
      renderMapPins()
    }

    function updatePairPreview() {
      pairPreviewText.textContent = warehouseSelect.value + ' to ' + requestSelect.value
    }

    warehouseSelect.addEventListener('change', updatePairPreview)
    requestSelect.addEventListener('change', updatePairPreview)

    document.getElementById('report-closure-form').addEventListener('submit', (e) => {
      e.preventDefault()
      const road = document.getElementById('road-name-input').value.trim()
      const coords = document.getElementById('road-coords-input').value.trim()
      const err = document.getElementById('report-form-error')

      if (!road || !coords) {
        err.hidden = false
        return
      }
      err.hidden = true

      const newId = 'c-' + Date.now()
      closures.unshift({
        id: newId,
        road: road,
        coords: coords,
        reportedAt: '14:28 IST',
        blockedPair: null,
        x: 295,
        y: 194,
      })
      selectedId = newId
      recordedBanner.hidden = false
      linkErrorBanner.hidden = true
      linkSuccessBanner.hidden = true
      syncSelected()
    })

    document.getElementById('dismiss-recorded-btn').addEventListener('click', () => {
      recordedBanner.hidden = true
    })

    document.getElementById('block-link-form').addEventListener('submit', (e) => {
      e.preventDefault()
      const sel = getSelected()
      if (!sel) return
      const pair = warehouseSelect.value + ' to ' + requestSelect.value
      sel.blockedPair = pair
      linkErrorBanner.hidden = true
      linkSuccessText.textContent = 'Blocked ' + pair + ' for matching eligibility.'
      linkSuccessBanner.hidden = false
      syncSelected()
    })

    document.getElementById('remove-selected-btn').addEventListener('click', () => {
      const sel = getSelected()
      if (!sel) return
      removeModalBody.textContent = 'Confirm removal of ' + sel.road + ' at ' + sel.coords + '.'
      removeModalRoad.textContent = sel.road
      removeModalCoords.textContent = sel.coords
      removeModal.hidden = false
      document.getElementById('remove-cancel-btn').focus()
    })

    function closeRemoveModal() {
      removeModal.hidden = true
    }

    document.getElementById('remove-cancel-btn').addEventListener('click', closeRemoveModal)
    document.getElementById('remove-closure-backdrop').addEventListener('click', closeRemoveModal)

    document.getElementById('remove-confirm-btn').addEventListener('click', () => {
      const idx = closures.findIndex((c) => c.id === selectedId)
      if (idx !== -1) {
        closures.splice(idx, 1)
        selectedId = closures[0] ? closures[0].id : null
      }
      closeRemoveModal()
      syncSelected()
    })

    // Mobile navigation drawer
    const mobileNav = document.getElementById('mobile-nav-drawer')
    document.getElementById('mobile-menu-open').addEventListener('click', () => {
      mobileNav.hidden = false
    })
    document.getElementById('mobile-menu-close').addEventListener('click', () => {
      mobileNav.hidden = true
    })
    document.getElementById('mobile-nav-backdrop').addEventListener('click', () => {
      mobileNav.hidden = true
    })

    updatePairPreview()
    syncSelected()
  })()
}
