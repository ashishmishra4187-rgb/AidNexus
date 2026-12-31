// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const requests = {
      'R-112': {
        id: 'R-112',
        sector: 'Civil Lines',
        item: 'Rescue boats',
        urgency: 'Critical',
        people: 140,
        status: 'Open critical',
      },
      'R-109': {
        id: 'R-109',
        sector: 'Yamuna Bank',
        item: 'Drinking water',
        urgency: 'Critical',
        people: 320,
        status: 'Open critical',
      },
      'R-115': {
        id: 'R-115',
        sector: 'Kashmere Gate',
        item: 'Medical kits',
        urgency: 'Critical',
        people: 85,
        status: 'Open critical',
      },
      'R-118': {
        id: 'R-118',
        sector: 'Mayur Vihar',
        item: 'Dry rations',
        urgency: 'High',
        people: 210,
        status: 'Confirmed',
      },
    }

    const order = ['R-112', 'R-109', 'R-115', 'R-118']
    let selectedId = 'R-112'
    let zoomLevel = 1

    const viewportGroup = document.getElementById('map-viewport-group')
    const zoomLabel = document.getElementById('map-zoom-label')
    const selectedQueueRef = document.getElementById('selected-queue-ref')
    const mapSelectedCaption = document.getElementById('map-selected-caption')

    function applyZoom() {
      viewportGroup.setAttribute('transform', 'translate(0, 0) scale(' + zoomLevel.toFixed(2) + ')')
      zoomLabel.textContent = Math.round(zoomLevel * 100) + '%'
    }

    function selectRequest(id) {
      if (!requests[id]) return
      selectedId = id
      const req = requests[id]

      // Update queue rows
      document.querySelectorAll('.queue-row').forEach((row) => {
        const isMatch = row.dataset.requestId === id
        row.setAttribute('aria-checked', isMatch ? 'true' : 'false')
        row.classList.toggle('bg-light-primary-container', isMatch)
        row.classList.toggle('border-light-primary', isMatch)
        row.classList.toggle('bg-light-surface', !isMatch)
        row.classList.toggle('border-transparent', !isMatch)
      })

      // Highlight pin on map WITHOUT resetting zoom
      document.querySelectorAll('.map-pin').forEach((pin) => {
        const isMatch = pin.dataset.requestId === id
        const halo = pin.querySelector('.pin-halo')
        if (halo) {
          halo.setAttribute('r', isMatch ? '20' : '14')
          halo.setAttribute('stroke-width', isMatch ? '2.5' : '1.5')
          halo.setAttribute('opacity', isMatch ? '1' : '0.6')
        }
      })

      selectedQueueRef.textContent = req.id + ' — ' + req.sector
      mapSelectedCaption.textContent = 'Highlighted: ' + req.id + ' (' + req.sector + ')'
    }

    document.querySelectorAll('.queue-row').forEach((row) => {
      row.addEventListener('click', () => selectRequest(row.dataset.requestId))
    })

    document.querySelectorAll('.map-pin').forEach((pin) => {
      pin.addEventListener('click', () => selectRequest(pin.dataset.requestId))
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          selectRequest(pin.dataset.requestId)
        }
      })
    })

    document.getElementById('review-next-btn').addEventListener('click', () => {
      const idx = order.indexOf(selectedId)
      const nextId = order[(idx + 1) % order.length]
      selectRequest(nextId)
    })

    document.getElementById('zoom-in-btn').addEventListener('click', () => {
      zoomLevel = Math.min(1.6, zoomLevel + 0.2)
      applyZoom()
    })

    document.getElementById('zoom-out-btn').addEventListener('click', () => {
      zoomLevel = Math.max(0.8, zoomLevel - 0.2)
      applyZoom()
    })

    document.getElementById('zoom-reset-btn').addEventListener('click', () => {
      zoomLevel = 1
      applyZoom()
    })

    // Refresh timestamp feedback
    document.getElementById('refresh-btn').addEventListener('click', () => {
      document.getElementById('last-updated-label').textContent = 'Last updated 14:33 IST'
      document.getElementById('mobile-last-updated').textContent = 'Last updated 14:33 IST'
    })

    // Filtered list drawer
    const drawerBackdrop = document.getElementById('filtered-list-backdrop')
    const drawerTitle = document.getElementById('filtered-drawer-title')
    const drawerBody = document.getElementById('filtered-drawer-body')

    function openFilteredDrawer(filter) {
      const labels = {
        all: 'All requests (100)',
        confirmed: 'Confirmed requests (32)',
        critical: 'Open critical requests (8)',
      }
      drawerTitle.textContent = labels[filter] || 'Filtered requests'
      const items = Object.values(requests).filter((r) => {
        if (filter === 'critical') return r.urgency === 'Critical'
        if (filter === 'confirmed') return r.status === 'Confirmed' || r.id === 'R-109'
        return true
      })

      drawerBody.innerHTML = items
        .map(
          (r) =>
            '<div class="p-md rounded-md border border-light-outline-variant bg-light-surface">' +
            '<div class="flex items-center justify-between gap-sm">' +
            '<span class="font-label text-label-md text-light-on-surface font-semibold tabular-nums">' +
            r.id +
            ' · ' +
            r.sector +
            '</span>' +
            '<span class="px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm">' +
            r.urgency +
            '</span>' +
            '</div>' +
            '<p class="mt-xs font-body text-body-md text-light-on-surface-variant">' +
            r.item +
            ' · ' +
            r.people +
            ' people affected</p>' +
            '</div>',
        )
        .join('')

      drawerBackdrop.hidden = false
    }

    document.querySelectorAll('.metric-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => openFilteredDrawer(btn.dataset.filter))
    })

    function closeFilteredDrawer() {
      drawerBackdrop.hidden = true
    }

    document.getElementById('filtered-drawer-close').addEventListener('click', closeFilteredDrawer)
    document.getElementById('filtered-drawer-done').addEventListener('click', closeFilteredDrawer)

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
  })()
}
