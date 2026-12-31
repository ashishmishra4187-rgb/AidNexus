// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const records = {
      'R-104': {
        id: 'R-104',
        type: 'Request',
        resource: 'Drinking water',
        qty: '100 L',
        urgency: 'High',
        status: 'Confirmed · Awaiting dispatch',
        note: 'East Depot staging point · 2 records at this coordinate.',
        cta: 'Review request',
      },
      'R-112': {
        id: 'R-112',
        type: 'Request',
        resource: 'Rescue boats',
        qty: '2 boats',
        urgency: 'Critical',
        status: 'Open critical · 140 people affected',
        note: 'Civil Lines sector · Urgent water rescue needed.',
        cta: 'Review request',
      },
      'R-109': {
        id: 'R-109',
        type: 'Request',
        resource: 'Drinking water',
        qty: '400 L',
        urgency: 'Critical',
        status: 'Open critical · 320 people affected',
        note: 'Shakarpur cluster · Yamuna Bank.',
        cta: 'Review request',
      },
      'R-115': {
        id: 'R-115',
        type: 'Request',
        resource: 'Medical kits',
        qty: '18 kits',
        urgency: 'Critical',
        status: 'Open critical · 85 people affected',
        note: 'Shakarpur cluster.',
        cta: 'Review request',
      },
      'R-118': {
        id: 'R-118',
        type: 'Request',
        resource: 'Dry rations',
        qty: '210 packs',
        urgency: 'High',
        status: 'Confirmed',
        note: 'Shakarpur cluster.',
        cta: 'Review request',
      },
      'W-01': {
        id: 'W-01',
        type: 'Warehouse',
        resource: 'North Staging Depot',
        qty: '1,200 L water',
        urgency: 'Active',
        status: 'Operational · 2 vehicles docked',
        note: 'Ring Road North access.',
        cta: 'Open warehouse',
      },
      'W-02': {
        id: 'W-02',
        type: 'Warehouse',
        resource: 'East Depot',
        qty: '1,600 L water',
        urgency: 'Active',
        status: 'Operational · Co-located with R-104',
        note: 'Vikas Marg hub.',
        cta: 'Open warehouse',
      },
      'S-01': {
        id: 'S-01',
        type: 'Shelter',
        resource: 'Yamuna Vihar Camp',
        qty: '180 / 250 capacity',
        urgency: 'Open',
        status: 'Accepting evacuees',
        note: 'Water and medical aid active.',
        cta: 'View shelter',
      },
      'S-02': {
        id: 'S-02',
        type: 'Shelter',
        resource: 'Civil Lines Relief Hall',
        qty: '95 / 120 capacity',
        urgency: 'Open',
        status: 'Accepting evacuees',
        note: 'Near Ring Road.',
        cta: 'View shelter',
      },
      'V-07': {
        id: 'V-07',
        type: 'Vehicle',
        resource: 'DEMO-07 (500 kg)',
        qty: '60 L water',
        urgency: 'In transit',
        status: 'Last reported 2m ago',
        note: 'En route to Yamuna Vihar.',
        cta: 'Track delivery',
      },
      'CL-01': {
        id: 'CL-01',
        type: 'Closure',
        resource: 'ITO Bridge',
        qty: 'Full closure',
        urgency: 'Closed',
        status: 'Flooded approach · Use Vikas Marg',
        note: 'Updated 14:15 IST.',
        cta: 'View detour',
      },
      'CL-02': {
        id: 'CL-02',
        type: 'Closure',
        resource: 'Wazirabad Causeway',
        qty: 'Full closure',
        urgency: 'Closed',
        status: 'Submerged · Do not route',
        note: 'Updated 13:50 IST.',
        cta: 'View detour',
      },
    }

    const layersPanel = document.getElementById('layers-panel')
    const toggleLayersBtn = document.getElementById('toggle-layers-btn')
    const colocatedChooser = document.getElementById('colocated-chooser')
    const detailDrawer = document.getElementById('record-detail-drawer')
    const keyboardListPanel = document.getElementById('keyboard-list-panel')
    const desktopListToggle = document.getElementById('desktop-list-toggle')
    const mapTransformGroup = document.getElementById('map-transform-group')

    // Layer toggles preserve choices when drawer closes
    document.querySelectorAll('.layer-toggle').forEach((cb) => {
      cb.addEventListener('change', () => {
        const group = document.getElementById(cb.dataset.layer)
        if (group) group.style.display = cb.checked ? '' : 'none'
      })
    })

    document.getElementById('show-stale-toggle').addEventListener('change', (e) => {
      document.getElementById('stale-vehicle-marker').classList.toggle('hidden', !e.target.checked)
    })

    function toggleLayers(show) {
      layersPanel.classList.toggle('hidden', !show)
      layersPanel.classList.toggle('flex', show)
      layersPanel.classList.toggle('lg:flex', show)
      toggleLayersBtn.setAttribute('aria-expanded', show ? 'true' : 'false')
    }

    toggleLayersBtn.addEventListener('click', () => {
      const isCurrentlyHidden =
        (layersPanel.classList.contains('hidden') && window.innerWidth < 1024) ||
        (layersPanel.classList.contains('hidden') && !layersPanel.classList.contains('lg:flex'))
      toggleLayers(isCurrentlyHidden)
    })
    document.getElementById('close-layers-btn').addEventListener('click', () => toggleLayers(false))

    // Expand cluster by selecting its count
    document.getElementById('cluster-shakarpur').addEventListener('click', function () {
      this.hidden = true
      document.getElementById('cluster-expanded-items').classList.remove('hidden')
    })

    // Select record and populate right drawer + mobile summary
    function selectRecord(id) {
      const rec = records[id]
      if (!rec) return
      document.getElementById('drawer-ref-title').textContent = rec.id
      document.getElementById('drawer-type-chip').textContent = rec.urgency
      document.getElementById('drawer-resource').textContent = rec.resource
      document.getElementById('drawer-quantity').textContent = rec.qty
      document.getElementById('drawer-urgency').textContent = rec.urgency
      document.getElementById('drawer-status').textContent = rec.status
      document.getElementById('drawer-location-note').textContent = rec.note
      document.getElementById('drawer-primary-cta').textContent = rec.cta

      document.getElementById('mobile-selected-ref').textContent = rec.id
      document.getElementById('mobile-selected-qty').textContent = rec.qty
      document.getElementById('mobile-selected-desc').textContent = rec.resource + ' · ' + rec.status

      detailDrawer.classList.remove('hidden')
      detailDrawer.classList.add('lg:flex')
    }

    document.querySelectorAll('.map-record').forEach((el) => {
      el.addEventListener('click', () => {
        if (el.dataset.colocated === 'true') {
          colocatedChooser.hidden = false
        } else {
          selectRecord(el.dataset.recordId)
        }
      })
    })

    document.querySelectorAll('.colocated-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        colocatedChooser.hidden = true
        selectRecord(btn.dataset.selectRecord)
      })
    })

    document.getElementById('open-colocated-from-drawer').addEventListener('click', () => {
      colocatedChooser.hidden = false
    })

    document.getElementById('close-colocated-btn').addEventListener('click', () => {
      colocatedChooser.hidden = true
    })

    document.getElementById('close-detail-drawer-btn').addEventListener('click', () => {
      detailDrawer.classList.add('hidden')
      detailDrawer.classList.remove('lg:flex')
    })

    // Fit results
    document.getElementById('fit-results-btn').addEventListener('click', () => {
      mapTransformGroup.setAttribute('transform', 'translate(0, 0) scale(1)')
    })

    // Populate keyboard-accessible lists (desktop + mobile)
    function renderRecordList(containerId) {
      const container = document.getElementById(containerId)
      container.innerHTML = Object.values(records)
        .map(
          (r) =>
            '<button type="button" data-list-id="' +
            r.id +
            '" class="list-record-btn w-full text-left px-md py-sm min-h-2xl hover:bg-light-surface-ground flex items-center justify-between gap-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary">' +
            '<div class="min-w-0">' +
            '<p class="font-label text-label-md text-light-on-surface font-semibold truncate">' +
            r.id +
            ' · ' +
            r.resource +
            '</p>' +
            '<p class="font-body text-body-md text-light-on-surface-variant truncate">' +
            r.type +
            ' · ' +
            r.status +
            '</p>' +
            '</div>' +
            '<span class="shrink-0 font-label text-label-sm text-light-primary font-semibold">' +
            r.urgency +
            '</span>' +
            '</button>',
        )
        .join('')

      container.querySelectorAll('.list-record-btn').forEach((btn) => {
        btn.addEventListener('click', () => selectRecord(btn.dataset.listId))
      })
    }

    renderRecordList('desktop-records-list')
    renderRecordList('mobile-panel-list')

    desktopListToggle.addEventListener('click', () => {
      const isHidden = keyboardListPanel.hidden
      keyboardListPanel.hidden = !isHidden
      desktopListToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false')
    })

    document.getElementById('close-list-panel-btn').addEventListener('click', () => {
      keyboardListPanel.hidden = true
      desktopListToggle.setAttribute('aria-expanded', 'false')
    })

    // Mobile Map / List tabs
    const tabMap = document.getElementById('mobile-tab-map')
    const tabList = document.getElementById('mobile-tab-list')
    const panelMap = document.getElementById('mobile-panel-map')
    const panelList = document.getElementById('mobile-panel-list')

    tabMap.addEventListener('click', () => {
      tabMap.setAttribute('aria-selected', 'true')
      tabList.setAttribute('aria-selected', 'false')
      tabMap.className =
        'min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md font-semibold'
      tabList.className =
        'min-h-2xl px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-ground font-label text-label-md'
      panelMap.hidden = false
      panelList.hidden = true
    })

    tabList.addEventListener('click', () => {
      tabList.setAttribute('aria-selected', 'true')
      tabMap.setAttribute('aria-selected', 'false')
      tabList.className =
        'min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md font-semibold'
      tabMap.className =
        'min-h-2xl px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-ground font-label text-label-md'
      panelList.hidden = false
      panelMap.hidden = true
    })

    // Escape closes active panel before leaving the map
    events.listen('keydown', (e) => {
      if (e.key !== 'Escape') return
      if (!colocatedChooser.hidden) {
        colocatedChooser.hidden = true
        return
      }
      if (!detailDrawer.classList.contains('hidden')) {
        detailDrawer.classList.add('hidden')
        detailDrawer.classList.remove('lg:flex')
        return
      }
      if (!layersPanel.hidden) {
        toggleLayers(false)
        return
      }
      if (!keyboardListPanel.hidden) {
        keyboardListPanel.hidden = true
        desktopListToggle.setAttribute('aria-expanded', 'false')
      }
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
  })()
}
