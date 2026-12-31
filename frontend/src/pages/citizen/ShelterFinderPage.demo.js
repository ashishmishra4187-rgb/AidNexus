// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var shelters = {
      'river-school': {
        name: 'River School',
        spaces: 18,
        distance: 1.2,
        coords: '28.7042, 77.2785',
        full: false,
      },
      'north-hall': {
        name: 'North Hall',
        spaces: 0,
        distance: 1.8,
        coords: '28.7110, 77.2692',
        full: true,
      },
      'east-centre': {
        name: 'East Community Centre',
        spaces: 9,
        distance: 2.6,
        coords: '28.6985, 77.2890',
        full: false,
      },
      'yamuna-sports': {
        name: 'Yamuna Sports Complex',
        spaces: 24,
        distance: 4.1,
        coords: '28.6920, 77.2815',
        full: false,
      },
    }

    var originLabels = {
      'yamuna-vihar': 'Yamuna Vihar',
      shahdara: 'Shahdara Junction',
      'mayur-vihar': 'Mayur Vihar Phase 1',
      seelampur: 'Seelampur Crossing',
    }

    var currentOrigin = 'yamuna-vihar'

    var pins = document.querySelectorAll('.shelter-pin')
    var rows = document.querySelectorAll('.shelter-row')
    var radiusBtns = document.querySelectorAll('.radius-btn')
    var originSelect = document.getElementById('origin-select')
    var useGpsBtn = document.getElementById('use-gps-btn')
    var gpsFailedBanner = document.getElementById('variant-gps-failed')
    var dismissGpsError = document.getElementById('dismiss-gps-error')
    var noResultsSection = document.getElementById('variant-no-results')
    var splitGrid = document.getElementById('split-content-grid')
    var expandRadiusBtn = document.getElementById('expand-radius-btn')
    var refreshBtn = document.getElementById('refresh-availability-btn')
    var lastUpdatedLabel = document.getElementById('last-updated-label')

    var detailClearing = document.getElementById('detail-clearing-state')
    var detailActive = document.getElementById('detail-active-state')
    var detailName = document.getElementById('detail-name')
    var detailStatusBadge = document.getElementById('detail-status-badge')
    var detailDistance = document.getElementById('detail-distance')
    var detailSpaces = document.getElementById('detail-spaces')
    var detailSpacesLabel = document.getElementById('detail-spaces-label')
    var detailCoords = document.getElementById('detail-coords')

    var tabSplit = document.getElementById('tab-split-view')
    var tabList = document.getElementById('tab-list-view')
    var mapPanel = document.getElementById('map-panel')

    function selectShelter(id) {
      var s = shelters[id]
      if (!s) return

      // Sync list rows
      rows.forEach(function (row) {
        var isSelected = row.getAttribute('data-shelter-id') === id
        row.setAttribute('aria-pressed', isSelected ? 'true' : 'false')
        row.classList.toggle('bg-light-primary-container', isSelected)
        row.classList.toggle('bg-light-surface', !isSelected)
      })

      // Sync map pins
      pins.forEach(function (pin) {
        var pinId = pin.getAttribute('data-shelter-id')
        var isSelected = pinId === id
        var isFull = shelters[pinId] && shelters[pinId].full
        var ring = pin.querySelector('.pin-ring')
        var bg = pin.querySelector('.pin-bg')
        var house = pin.querySelector('.pin-house')
        var dash = pin.querySelector('line')

        ring.setAttribute('fill-opacity', isSelected ? '0.16' : '0')
        if (isSelected) {
          bg.setAttribute('fill', isFull ? '#3D494C' : '#006F66')
          bg.setAttribute('stroke', '#FFFFFF')
          house.setAttribute('stroke', '#FFFFFF')
          if (dash) dash.setAttribute('stroke', '#FFFFFF')
        } else {
          bg.setAttribute('fill', '#FFFFFF')
          bg.setAttribute('stroke', isFull ? '#3D494C' : '#006F66')
          house.setAttribute('stroke', isFull ? '#3D494C' : '#006F66')
          if (dash) dash.setAttribute('stroke', '#3D494C')
        }
      })

      // Update detail sheet
      detailName.textContent = s.name
      detailDistance.textContent =
        s.distance.toFixed(1) + ' km from ' + (originLabels[currentOrigin] || 'Yamuna Vihar')
      detailSpaces.textContent = String(s.spaces)
      detailCoords.textContent = s.coords

      if (s.full) {
        detailStatusBadge.textContent = 'Full'
        detailStatusBadge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm'
        detailSpaces.className = 'font-headline text-title-lg text-light-on-surface-variant tabular-nums'
        detailSpacesLabel.textContent = 'Full'
      } else {
        detailStatusBadge.textContent = 'Open'
        detailStatusBadge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm'
        detailSpaces.className = 'font-headline text-title-lg text-light-primary tabular-nums'
        detailSpacesLabel.textContent = 'free spaces'
      }
    }

    function applyRadius(radiusKm) {
      radiusBtns.forEach(function (btn) {
        var isSelected = Number(btn.getAttribute('data-radius')) === radiusKm
        btn.setAttribute('aria-checked', isSelected ? 'true' : 'false')
        btn.classList.toggle('bg-light-primary', isSelected)
        btn.classList.toggle('text-light-on-primary', isSelected)
        btn.classList.toggle('text-light-on-surface-variant', !isSelected)
      })

      var visibleCount = 0
      rows.forEach(function (row) {
        var id = row.getAttribute('data-shelter-id')
        var show = shelters[id].distance <= radiusKm
        row.hidden = !show
        if (show) visibleCount++
      })

      pins.forEach(function (pin) {
        var id = pin.getAttribute('data-shelter-id')
        pin.style.display = shelters[id].distance <= radiusKm ? '' : 'none'
      })

      var mobileCount = document.getElementById('mobile-result-count')
      var desktopCount = document.getElementById('desktop-result-count')
      mobileCount.textContent = visibleCount + ' shelters within ' + radiusKm + ' km'
      desktopCount.textContent = visibleCount + ' within ' + radiusKm + ' km'

      if (visibleCount === 0) {
        noResultsSection.hidden = false
        splitGrid.hidden = true
      } else {
        noResultsSection.hidden = true
        splitGrid.hidden = false
      }
    }

    pins.forEach(function (pin) {
      pin.addEventListener('click', function () {
        selectShelter(pin.getAttribute('data-shelter-id'))
      })
      pin.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          selectShelter(pin.getAttribute('data-shelter-id'))
        }
      })
    })

    rows.forEach(function (row) {
      row.addEventListener('click', function () {
        selectShelter(row.getAttribute('data-shelter-id'))
      })
    })

    radiusBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyRadius(Number(btn.getAttribute('data-radius')))
      })
    })

    originSelect.addEventListener('change', function () {
      currentOrigin = originSelect.value
      // Clear old selection until fresh results arrive

      rows.forEach(function (row) {
        row.setAttribute('aria-pressed', 'false')
        row.classList.remove('bg-light-primary-container')
        row.classList.add('bg-light-surface')
      })
      detailActive.hidden = true
      detailClearing.hidden = false

      events.setTimeout(function () {
        detailClearing.hidden = true
        detailActive.hidden = false
        selectShelter('river-school')
      }, 350)
    })

    useGpsBtn.addEventListener('click', function () {
      if (!navigator.geolocation) {
        gpsFailedBanner.hidden = false
        return
      }
      navigator.geolocation.getCurrentPosition(
        function () {
          gpsFailedBanner.hidden = true
        },
        function () {
          gpsFailedBanner.hidden = false
        },
      )
    })

    dismissGpsError.addEventListener('click', function () {
      gpsFailedBanner.hidden = true
    })

    expandRadiusBtn.addEventListener('click', function () {
      applyRadius(10)
    })

    refreshBtn.addEventListener('click', function () {
      var now = new Date()
      var hh = String(now.getHours()).padStart(2, '0')
      var mm = String(now.getMinutes()).padStart(2, '0')
      lastUpdatedLabel.textContent = 'Updated ' + hh + ':' + mm + ' IST'
    })

    tabSplit.addEventListener('click', function () {
      tabSplit.setAttribute('aria-selected', 'true')
      tabList.setAttribute('aria-selected', 'false')
      tabSplit.classList.add('bg-light-primary', 'text-light-on-primary')
      tabSplit.classList.remove('text-light-on-surface-variant')
      tabList.classList.remove('bg-light-primary', 'text-light-on-primary')
      tabList.classList.add('text-light-on-surface-variant')
      mapPanel.classList.remove('hidden')
    })

    tabList.addEventListener('click', function () {
      tabList.setAttribute('aria-selected', 'true')
      tabSplit.setAttribute('aria-selected', 'false')
      tabList.classList.add('bg-light-primary', 'text-light-on-primary')
      tabList.classList.remove('text-light-on-surface-variant')
      tabSplit.classList.remove('bg-light-primary', 'text-light-on-primary')
      tabSplit.classList.add('text-light-on-surface-variant')
      mapPanel.classList.add('hidden')
    })
  })()
}
