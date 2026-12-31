// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const shelters = [
      {
        id: 'river-school',
        name: 'River School',
        coords: '28.6861° N, 77.2248° E',
        free: 18,
        reportedAt: '14:18 IST',
        x: 355,
        y: 105,
      },
      {
        id: 'civil-lines',
        name: 'Civil Lines Hall',
        coords: '28.6789° N, 77.2215° E',
        free: 24,
        reportedAt: '14:05 IST',
        x: 195,
        y: 150,
      },
      {
        id: 'yamuna-sports',
        name: 'Yamuna Sports Complex',
        coords: '28.6642° N, 77.2810° E',
        free: 0,
        reportedAt: '13:52 IST',
        x: 545,
        y: 195,
      },
      {
        id: 'kashmere-gate',
        name: 'Kashmere Gate School',
        coords: '28.6675° N, 77.2286° E',
        free: 9,
        reportedAt: '13:40 IST',
        x: 255,
        y: 245,
      },
    ]

    let selectedId = 'river-school'
    let pendingNewFree = null

    const listEl = document.getElementById('shelter-list')
    const countEl = document.getElementById('shelter-count-label')
    const pinsLayer = document.getElementById('map-pins-layer')
    const mapFocusLabel = document.getElementById('map-focus-label')

    const sheetName = document.getElementById('selected-shelter-name')
    const sheetBadge = document.getElementById('selected-shelter-badge')
    const currentFreeLabel = document.getElementById('current-free-label')
    const lastReportNote = document.getElementById('last-report-note')
    const freeInput = document.getElementById('new-free-spaces')
    const deltaPreview = document.getElementById('delta-preview')
    const capacityError = document.getElementById('capacity-error')

    const confirmModal = document.getElementById('confirm-update-modal')
    const confirmShelterHeading = document.getElementById('confirm-shelter-heading')
    const confirmLargeNumber = document.getElementById('confirm-large-number')
    const confirmTransitionText = document.getElementById('confirm-transition-text')
    const confirmZeroNote = document.getElementById('confirm-zero-note')

    const successBanner = document.getElementById('update-success-banner')
    const successText = document.getElementById('update-success-text')

    const addModal = document.getElementById('add-shelter-modal')
    const addError = document.getElementById('add-shelter-error')

    function getSelected() {
      return shelters.find((s) => s.id === selectedId) || shelters[0]
    }

    function renderList() {
      countEl.textContent = shelters.length + (shelters.length === 1 ? ' site' : ' sites')
      listEl.innerHTML = shelters
        .map((s) => {
          const isSelected = s.id === selectedId
          const isFull = s.free === 0
          const badge = isFull
            ? '<span class="shrink-0 inline-flex items-center px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm font-semibold whitespace-nowrap">Full</span>'
            : '<span class="shrink-0 inline-flex items-center px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold tabular-nums whitespace-nowrap">' +
              s.free +
              ' free</span>'

          return (
            '<button type="button" role="option" aria-selected="' +
            isSelected +
            '" data-shelter-id="' +
            s.id +
            '" ' +
            'class="w-full text-left px-md py-md flex items-center justify-between gap-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary ' +
            (isSelected ? 'bg-light-primary-container' : 'bg-light-surface hover:bg-light-surface-ground') +
            '">' +
            '<div class="min-w-0">' +
            '<div class="font-label text-label-md text-light-on-surface font-semibold truncate">' +
            s.name +
            '</div>' +
            '<div class="mt-xs font-body text-body-md text-light-on-surface-variant tabular-nums">' +
            s.coords +
            '</div>' +
            '</div>' +
            badge +
            '</button>'
          )
        })
        .join('')

      listEl.querySelectorAll('[data-shelter-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedId = btn.getAttribute('data-shelter-id')
          syncSelectedUI(false)
        })
      })
    }

    function renderMapPins() {
      const selected = getSelected()
      mapFocusLabel.textContent = 'Highlighted: ' + selected.name

      pinsLayer.innerHTML = shelters
        .map((s) => {
          const isSelected = s.id === selectedId
          const isFull = s.free === 0
          const fill = isSelected ? '#006F66' : isFull ? '#8E1214' : '#102D40'
          const countLabel = isFull ? 'Full' : s.free + ' free'

          return (
            '<g data-pin-id="' +
            s.id +
            '" class="cursor-pointer">' +
            (isSelected
              ? '<circle cx="' +
                s.x +
                '" cy="' +
                s.y +
                '" r="20" fill="#E8F3F0" stroke="#006F66" stroke-width="2"/>'
              : '') +
            '<circle cx="' +
            s.x +
            '" cy="' +
            s.y +
            '" r="10" fill="' +
            fill +
            '" stroke="#FFFFFF" stroke-width="2"/>' +
            '<rect x="' +
            (s.x + 14) +
            '" y="' +
            (s.y - 16) +
            '" width="152" height="32" rx="6" fill="#FFFFFF" stroke="' +
            (isSelected ? '#006F66' : '#CEDBDF') +
            '" stroke-width="' +
            (isSelected ? '2' : '1') +
            '"/>' +
            '<text x="' +
            (s.x + 22) +
            '" y="' +
            (s.y - 3) +
            '" fill="#102D40" font-family="Inter, sans-serif" font-size="11" font-weight="600">' +
            s.name +
            '</text>' +
            '<text x="' +
            (s.x + 22) +
            '" y="' +
            (s.y + 10) +
            '" fill="' +
            (isFull ? '#8E1214' : '#3D494C') +
            '" font-family="Inter, sans-serif" font-size="10" font-weight="600">' +
            countLabel +
            '</text>' +
            '</g>'
          )
        })
        .join('')

      pinsLayer.querySelectorAll('[data-pin-id]').forEach((pin) => {
        pin.addEventListener('click', () => {
          selectedId = pin.getAttribute('data-pin-id')
          syncSelectedUI(false)
        })
      })
    }

    function updateDeltaPreview() {
      const s = getSelected()
      const raw = freeInput.value.trim()
      if (raw === '') {
        deltaPreview.textContent = 'Enter a whole number for new free spaces.'
        return
      }
      const val = Number(raw)
      if (Number.isNaN(val) || val < 0 || !Number.isInteger(val)) {
        deltaPreview.textContent = 'Enter 0 or a positive whole number.'
        return
      }
      const diff = val - s.free
      if (diff === 0) {
        deltaPreview.textContent = 'No change from current count'
      } else if (diff < 0) {
        deltaPreview.textContent = Math.abs(diff) + (Math.abs(diff) === 1 ? ' fewer space' : ' fewer spaces')
      } else {
        deltaPreview.textContent = diff + (diff === 1 ? ' more space' : ' more spaces')
      }
    }

    function syncSelectedUI(keepInput) {
      const s = getSelected()
      sheetName.textContent = s.name
      if (s.free === 0) {
        sheetBadge.textContent = 'Full'
        sheetBadge.className =
          'shrink-0 inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm font-semibold whitespace-nowrap'
      } else {
        sheetBadge.textContent = 'Available'
        sheetBadge.className =
          'shrink-0 inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold whitespace-nowrap'
      }

      currentFreeLabel.textContent =
        s.free === 0 ? 'Currently Full (0 free)' : 'Currently ' + s.free + ' free'
      lastReportNote.textContent = 'Figure from the last report (' + s.reportedAt + ').'
      capacityError.hidden = true

      if (!keepInput) {
        if (s.id === 'river-school' && s.free === 18) {
          freeInput.value = '12'
        } else {
          freeInput.value = ''
        }
      }
      updateDeltaPreview()
      renderList()
      renderMapPins()
    }

    freeInput.addEventListener('input', () => {
      capacityError.hidden = true
      updateDeltaPreview()
    })

    document.getElementById('update-capacity-form').addEventListener('submit', (e) => {
      e.preventDefault()
      const s = getSelected()
      const raw = freeInput.value.trim()
      const val = Number(raw)

      if (raw === '' || Number.isNaN(val) || val < 0 || !Number.isInteger(val)) {
        capacityError.hidden = false
        freeInput.focus()
        return
      }

      pendingNewFree = val
      confirmShelterHeading.textContent = s.name
      confirmLargeNumber.textContent = String(val)

      const diff = val - s.free
      let diffText = ''
      if (diff < 0)
        diffText = ' (' + Math.abs(diff) + (Math.abs(diff) === 1 ? ' fewer space' : ' fewer spaces') + ')'
      else if (diff > 0) diffText = ' (' + diff + (diff === 1 ? ' more space' : ' more spaces') + ')'
      else diffText = ' (no change)'

      confirmTransitionText.textContent = s.free + ' to ' + val + ' free spaces' + diffText
      confirmZeroNote.hidden = val !== 0
      confirmModal.hidden = false
      document.getElementById('confirm-cancel-btn').focus()
    })

    document.getElementById('confirm-cancel-btn').addEventListener('click', () => {
      confirmModal.hidden = true
      freeInput.focus()
    })

    document.getElementById('confirm-update-backdrop').addEventListener('click', () => {
      confirmModal.hidden = true
    })

    document.getElementById('confirm-save-btn').addEventListener('click', () => {
      const s = getSelected()
      const oldFree = s.free
      s.free = pendingNewFree
      s.reportedAt = '14:26 IST'
      confirmModal.hidden = true

      successText.textContent =
        s.name +
        ' updated from ' +
        oldFree +
        ' to ' +
        s.free +
        (s.free === 0 ? ' free spaces (Full).' : ' free spaces.')
      successBanner.hidden = false
      syncSelectedUI(true)
    })

    document.getElementById('dismiss-success-btn').addEventListener('click', () => {
      successBanner.hidden = true
    })

    // Add Shelter Modal
    document.getElementById('open-add-shelter-btn').addEventListener('click', () => {
      addError.hidden = true
      addModal.hidden = false
      document.getElementById('add-shelter-name').focus()
    })

    function closeAddModal() {
      addModal.hidden = true
    }

    document.getElementById('add-shelter-close').addEventListener('click', closeAddModal)
    document.getElementById('add-shelter-cancel').addEventListener('click', closeAddModal)
    document.getElementById('add-shelter-backdrop').addEventListener('click', closeAddModal)

    document.getElementById('add-shelter-form').addEventListener('submit', (e) => {
      e.preventDefault()
      const nameVal = document.getElementById('add-shelter-name').value.trim()
      const coordsVal = document.getElementById('add-shelter-coords').value.trim()
      const freeRaw = document.getElementById('add-shelter-free').value.trim()
      const freeVal = Number(freeRaw)

      if (
        !nameVal ||
        !coordsVal ||
        freeRaw === '' ||
        Number.isNaN(freeVal) ||
        freeVal < 0 ||
        !Number.isInteger(freeVal)
      ) {
        addError.hidden = false
        return
      }

      const newId = 'shelter-' + (shelters.length + 1)
      shelters.push({
        id: newId,
        name: nameVal,
        coords: coordsVal,
        free: freeVal,
        reportedAt: '14:26 IST',
        x: 410,
        y: 235,
      })
      selectedId = newId
      closeAddModal()
      successText.textContent =
        nameVal + ' added with ' + freeVal + (freeVal === 0 ? ' free spaces (Full).' : ' free spaces.')
      successBanner.hidden = false
      syncSelectedUI(false)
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

    syncSelectedUI(true)
  })()
}
