// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const trips = {
      'D-64': {
        ref: 'D-64',
        status: 'Waiting for pickup',
        badgeClass: 'bg-light-surface-muted text-light-on-surface-variant',
        iconType: 'package',
        pickup: 'East Depot · Mayur Vihar Phase 1',
        destination: 'Yamuna Vihar Sector 4',
        latest: 'Assigned to DL-01-REL-442 · Loading scheduled at Bay 2',
        position: 'Position unavailable (waiting at depot)',
        vehicle: 'DL-01-REL-442',
        cargo: '60 L drinking water',
        allocation: 'A-61',
      },
      'D-65': {
        ref: 'D-65',
        status: 'Waiting for pickup',
        badgeClass: 'bg-light-surface-muted text-light-on-surface-variant',
        iconType: 'package',
        pickup: 'North Warehouse · Civil Lines',
        destination: 'Wazirabad Relief Camp',
        latest: 'Assigned to UP-14-VAN-09 · Dispatch manifest ready',
        position: 'Position unavailable (waiting at depot)',
        vehicle: 'UP-14-VAN-09',
        cargo: '40 blankets',
        allocation: 'A-59',
      },
      'D-62': {
        ref: 'D-62',
        status: 'On the road',
        badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
        iconType: 'arrow',
        pickup: 'East Depot · Mayur Vihar Phase 1',
        destination: 'Yamuna Vihar Sector 4',
        latest: 'Departed East Depot at 13:45 IST · En route via NH-9 corridor',
        position: '28.6139° N, 77.2775° E · 14:20 IST',
        vehicle: 'DEMO-07',
        cargo: '100 L drinking water',
        allocation: 'A-57',
      },
      'D-63': {
        ref: 'D-63',
        status: 'On the road',
        badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
        iconType: 'arrow',
        pickup: 'South Hub · Okhla Phase 2',
        destination: 'River School Shelter',
        latest: 'Departed South Hub at 13:55 IST · En route',
        position: 'Position unavailable (driver sharing disabled)',
        vehicle: 'DL-01-REL-442',
        cargo: '30 hygiene kits',
        allocation: 'A-58',
      },
      'D-61': {
        ref: 'D-61',
        status: 'Partial',
        badgeClass: 'bg-medium-container text-on-medium-container',
        iconType: 'warning',
        pickup: 'East Depot · Mayur Vihar Phase 1',
        destination: 'Yamuna Vihar Sector 4',
        latest: 'Handover recorded at 12:30 IST · 45 L delivered, 15 L short',
        position: '28.7024° N, 77.2768° E · 12:30 IST',
        vehicle: 'DEMO-07',
        cargo: '45 L of 60 L water',
        allocation: 'A-60',
      },
      'D-60': {
        ref: 'D-60',
        status: 'Delivered',
        badgeClass: 'bg-success-container text-on-success-container',
        iconType: 'check',
        pickup: 'East Depot · Mayur Vihar Phase 1',
        destination: 'River School Shelter',
        latest: 'Completed handover at 11:15 IST · Signed by shelter coordinator',
        position: '28.6412° N, 77.2690° E · 11:15 IST',
        vehicle: 'UP-14-VAN-09',
        cargo: '80 L drinking water',
        allocation: 'A-55',
      },
      'D-58': {
        ref: 'D-58',
        status: 'Failed',
        badgeClass: 'bg-critical-container text-on-critical-container',
        iconType: 'error',
        pickup: 'North Warehouse · Civil Lines',
        destination: 'North Hall',
        latest: 'Marked failed at 10:40 IST · Access road flooded, cargo returned',
        position: 'Position unavailable',
        vehicle: 'DL-01-REL-442',
        cargo: '25 blankets',
        allocation: 'A-52',
      },
    }

    const iconMarkup = {
      package:
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
      arrow:
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
      warning: '<span class="material-symbols-outlined text-[14px]" aria-hidden="true">warning</span>',
      check: '<span class="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>',
      error: '<span class="material-symbols-outlined text-[14px]" aria-hidden="true">error</span>',
    }

    const cards = document.querySelectorAll('.trip-card')
    const lanes = document.querySelectorAll('.board-lane')
    const filterTabs = document.querySelectorAll('.filter-tab')
    const detailRef = document.getElementById('detail-ref')
    const detailBadge = document.getElementById('detail-status-badge')
    const detailPickup = document.getElementById('detail-pickup')
    const detailDestination = document.getElementById('detail-destination')
    const detailLatest = document.getElementById('detail-latest')
    const detailPosition = document.getElementById('detail-position')
    const detailVehicle = document.getElementById('detail-vehicle')
    const detailCargo = document.getElementById('detail-cargo')
    const detailAllocation = document.getElementById('detail-allocation')
    const detailAllocationLink = document.getElementById('detail-allocation-link')
    const refreshBtn = document.getElementById('refresh-btn')
    const lastRefreshed = document.getElementById('last-refreshed')

    function selectTrip(tripId) {
      const data = trips[tripId]
      if (!data) return

      cards.forEach((card) => {
        const isSelected = card.dataset.tripId === tripId
        card.setAttribute('aria-pressed', isSelected ? 'true' : 'false')
        card.classList.toggle('border-l-4', isSelected)
        card.classList.toggle('border-l-light-primary', isSelected)
        card.classList.toggle('bg-light-primary-container/35', isSelected)
        card.classList.toggle('bg-light-surface', !isSelected)
      })

      detailRef.textContent = data.ref
      detailBadge.className =
        'inline-flex items-center gap-xs px-sm py-xs rounded-full font-label text-label-sm ' + data.badgeClass
      detailBadge.innerHTML = iconMarkup[data.iconType] + '<span>' + data.status + '</span>'
      detailPickup.textContent = data.pickup
      detailDestination.textContent = data.destination
      detailLatest.textContent = data.latest
      detailPosition.textContent = data.position
      detailVehicle.textContent = data.vehicle
      detailCargo.textContent = data.cargo
      detailAllocation.textContent = data.allocation
      detailAllocationLink.querySelector('span:last-child').textContent =
        'Return to allocation ' + data.allocation
    }

    cards.forEach((card) => {
      card.addEventListener('click', function () {
        selectTrip(card.dataset.tripId)
      })
    })

    function applyFilter(filterValue) {
      filterTabs.forEach((tab) => {
        const active = tab.dataset.filter === filterValue
        tab.setAttribute('aria-selected', active ? 'true' : 'false')
        tab.classList.toggle('bg-light-primary', active)
        tab.classList.toggle('text-light-on-primary', active)
        tab.classList.toggle('text-light-on-surface', !active)
        tab.classList.toggle('hover:bg-light-surface-ground', !active)
      })

      lanes.forEach((lane) => {
        const laneKey = lane.dataset.lane
        let laneVisible = false
        const laneCards = lane.querySelectorAll('.trip-card')
        laneCards.forEach((card) => {
          const match =
            filterValue === 'all' || filterValue === laneKey || card.dataset.exception === filterValue
          card.hidden = !match
          if (match) laneVisible = true
        })
        lane.hidden = !laneVisible
      })
    }

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', function () {
        applyFilter(tab.dataset.filter)
      })
    })

    if (refreshBtn && lastRefreshed) {
      refreshBtn.addEventListener('click', function () {
        const now = new Date()
        const hh = String(now.getHours()).padStart(2, '0')
        const mm = String(now.getMinutes()).padStart(2, '0')
        lastRefreshed.textContent = 'Updated ' + hh + ':' + mm + ' IST'
      })
    }

    const menuBtn = document.getElementById('mobile-menu-btn')
    const closeBtn = document.getElementById('mobile-menu-close')
    const drawer = document.getElementById('mobile-drawer')
    if (menuBtn && drawer && closeBtn) {
      menuBtn.addEventListener('click', function () {
        drawer.hidden = false
        menuBtn.setAttribute('aria-expanded', 'true')
        closeBtn.focus()
      })
      closeBtn.addEventListener('click', function () {
        drawer.hidden = true
        menuBtn.setAttribute('aria-expanded', 'false')
        menuBtn.focus()
      })
    }
  })()
}
