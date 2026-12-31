// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const deliveries = {
      'D-61': {
        status: 'In transit',
        badgeClass: 'bg-light-primary-container text-light-on-primary-container',
        volunteer: 'Priya Sharma (V-204)',
        vehicle: 'DL-01-AN-402',
        allocation: 'A-61 · East Depot',
        allocRef: 'A-61',
        gps: '14:32 IST (4 min ago)',
        markerTime: '14:32 IST',
        expected: '60 L Drinking water',
        reported: 'In transit (0 L yet)',
        reusable: false,
        failed: false,
        partial: false,
        events: [
          ['14:32 IST', 'Vehicle position reported near Ring Road (4.1 km to Civil Lines).'],
          ['14:21 IST', 'Departed East Depot Gate 2 with 60 L Drinking water.'],
          ['14:15 IST', 'Delivery D-61 assigned to Priya Sharma (DL-01-AN-402).'],
        ],
      },
      'D-60': {
        status: 'Delivered · Awaiting receipt',
        badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
        volunteer: 'Vikram Patel (V-118)',
        vehicle: 'DL-04-AN-118',
        allocation: 'A-60 · East Depot',
        allocRef: 'A-60',
        gps: '14:10 IST (26 min ago)',
        markerTime: '14:10 IST',
        expected: '40 L Drinking water',
        reported: '40 L reported · Awaiting confirmation',
        reusable: false,
        failed: false,
        partial: false,
        events: [
          ['14:10 IST', 'Volunteer recorded 40 L delivered; awaiting citizen receipt confirmation.'],
          ['13:52 IST', 'Departed East Depot Gate 1.'],
        ],
      },
      'D-59': {
        status: 'Partial',
        badgeClass: 'bg-high-container text-on-high-container',
        volunteer: 'Meera Nair (V-309)',
        vehicle: 'DL-01-AN-409',
        allocation: 'A-59 · North Depot',
        allocRef: 'A-59',
        gps: '13:58 IST (38 min ago)',
        markerTime: '13:58 IST',
        expected: '100 L Drinking water',
        reported: '70 L reported (30 L short)',
        reusable: false,
        failed: false,
        partial: true,
        events: [
          ['13:58 IST', 'Partial delivery reported: 70 L of 100 L delivered at River School.'],
          ['13:20 IST', 'Departed North Depot.'],
        ],
      },
      'D-58': {
        status: 'Issued · Reusable',
        badgeClass: 'bg-light-primary-container text-light-on-primary-container',
        volunteer: 'Arjun Verma (V-412)',
        vehicle: 'DL-09-AN-881',
        allocation: 'A-58 · East Depot',
        allocRef: 'A-58',
        gps: '13:40 IST (56 min ago)',
        markerTime: '13:40 IST',
        expected: '12 Tarpaulins (Reusable)',
        reported: '12 issued · Eligible for return',
        reusable: true,
        failed: false,
        partial: false,
        events: [
          ['13:40 IST', '12 Tarpaulins issued and confirmed at shelter; eligible for return when released.'],
          ['12:55 IST', 'Departed East Depot.'],
        ],
      },
      'D-57': {
        status: 'Failed',
        badgeClass: 'bg-critical-container text-on-critical-container',
        volunteer: 'Rohan Das (V-188)',
        vehicle: 'DL-02-AN-312',
        allocation: 'A-57 · Central Hub',
        allocRef: 'A-57',
        gps: '13:15 IST (1 hr 21 min ago)',
        markerTime: '13:15 IST',
        expected: '30 Hygiene kits',
        reported: '0 delivered (Failed)',
        reusable: false,
        failed: true,
        partial: false,
        events: [
          ['13:15 IST', 'Delivery marked Failed: road blocked at Kashmere Gate.'],
          ['12:48 IST', 'Departed Central Hub.'],
        ],
      },
    }

    const searchInput = document.getElementById('delivery-search')
    const listButtons = document.querySelectorAll('#delivery-list button[data-delivery-id]')
    const deliveryCount = document.getElementById('delivery-count')

    const tripRefHeading = document.getElementById('trip-ref-heading')
    const tripStatusBadge = document.getElementById('trip-status-badge')
    const inspectAllocLabel = document.getElementById('inspect-allocation-label')
    const openReturnBtn = document.getElementById('open-return-confirm-btn')
    const returnConfirmPanel = document.getElementById('return-confirm-panel')
    const failedBanner = document.getElementById('exception-failed-banner')
    const partialBanner = document.getElementById('exception-partial-banner')
    const noRecentPosBanner = document.getElementById('no-recent-pos-banner')
    const routeUnavailableBanner = document.getElementById('route-unavailable-banner')
    const svgRouteLine = document.getElementById('svg-route-line')
    const svgMarkerText = document.getElementById('svg-marker-text')
    const mapMarkerPill = document.getElementById('map-marker-timestamp-pill')

    const metaVolunteer = document.getElementById('meta-volunteer')
    const metaVehicle = document.getElementById('meta-vehicle')
    const metaAllocation = document.getElementById('meta-allocation')
    const metaGps = document.getElementById('meta-gps')
    const qtyExpected = document.getElementById('qty-expected')
    const qtyReported = document.getElementById('qty-reported')
    const eventsList = document.getElementById('events-list')

    let routeUnavailable = false
    let noRecentPos = false

    function selectDelivery(id) {
      const d = deliveries[id]
      if (!d) return

      listButtons.forEach((btn) => {
        const active = btn.dataset.deliveryId === id
        btn.setAttribute('aria-selected', active ? 'true' : 'false')
        if (active) {
          btn.classList.add('bg-light-primary-container/40')
          btn.classList.remove('bg-light-surface')
        } else {
          btn.classList.remove('bg-light-primary-container/40')
          btn.classList.add('bg-light-surface')
        }
      })

      tripRefHeading.textContent = id
      tripStatusBadge.textContent = d.status
      tripStatusBadge.className = `inline-flex items-center gap-xs px-md py-xs rounded-full font-label text-label-md ${d.badgeClass}`
      inspectAllocLabel.textContent = `Inspect ${d.allocRef}`

      metaVolunteer.textContent = d.volunteer
      metaVehicle.textContent = d.vehicle
      metaAllocation.textContent = d.allocation
      metaGps.textContent = noRecentPos ? '13:45 IST (51 min ago)' : d.gps

      qtyExpected.textContent = d.expected
      qtyReported.textContent = d.reported

      const markerTs = noRecentPos ? '13:45 IST (stale)' : d.markerTime
      svgMarkerText.textContent = `GPS ${markerTs}`
      mapMarkerPill.textContent = `Marker GPS: ${markerTs}`

      failedBanner.hidden = !d.failed
      partialBanner.hidden = !d.partial
      openReturnBtn.hidden = !d.reusable
      returnConfirmPanel.hidden = true

      eventsList.innerHTML = d.events
        .map(
          ([time, desc]) => `
          <li class="px-md py-sm flex items-baseline gap-md">
            <span class="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">${time}</span>
            <span class="font-body text-body-md text-light-on-surface">${desc}</span>
          </li>
        `,
        )
        .join('')
    }

    listButtons.forEach((btn) => {
      btn.addEventListener('click', () => selectDelivery(btn.dataset.deliveryId))
    })

    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase()
      let visible = 0
      listButtons.forEach((btn) => {
        const text = btn.textContent.toLowerCase()
        const match = !q || text.includes(q)
        btn.parentElement.hidden = !match
        if (match) visible += 1
      })
      deliveryCount.textContent = `${visible} ${visible === 1 ? 'trip' : 'trips'}`
    })

    // Independent Route Unavailable & No Recent Position toggles
    const toggleRouteBtn = document.getElementById('toggle-route-unavailable')
    const togglePosBtn = document.getElementById('toggle-no-recent-pos')

    toggleRouteBtn.addEventListener('click', () => {
      routeUnavailable = !routeUnavailable
      toggleRouteBtn.setAttribute('aria-pressed', routeUnavailable ? 'true' : 'false')
      toggleRouteBtn.classList.toggle('border-light-primary', routeUnavailable)
      toggleRouteBtn.classList.toggle('bg-light-primary-container', routeUnavailable)
      routeUnavailableBanner.hidden = !routeUnavailable
      svgRouteLine.style.display = routeUnavailable ? 'none' : 'block'
    })

    togglePosBtn.addEventListener('click', () => {
      noRecentPos = !noRecentPos
      togglePosBtn.setAttribute('aria-pressed', noRecentPos ? 'true' : 'false')
      togglePosBtn.classList.toggle('border-light-primary', noRecentPos)
      togglePosBtn.classList.toggle('bg-light-primary-container', noRecentPos)
      noRecentPosBanner.hidden = !noRecentPos
      const activeBtn = document.querySelector('#delivery-list button[aria-selected="true"]')
      if (activeBtn) selectDelivery(activeBtn.dataset.deliveryId)
    })

    document.getElementById('refresh-route-btn').addEventListener('click', () => {
      const activeBtn = document.querySelector('#delivery-list button[aria-selected="true"]')
      if (activeBtn) selectDelivery(activeBtn.dataset.deliveryId)
    })

    openReturnBtn.addEventListener('click', () => {
      returnConfirmPanel.hidden = false
    })
    document.getElementById('cancel-return-btn').addEventListener('click', () => {
      returnConfirmPanel.hidden = true
    })
    document.getElementById('confirm-return-btn').addEventListener('click', () => {
      returnConfirmPanel.hidden = true
      openReturnBtn.hidden = true
      tripStatusBadge.textContent = 'Returned'
      qtyReported.textContent = '12 returned to East Depot'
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
