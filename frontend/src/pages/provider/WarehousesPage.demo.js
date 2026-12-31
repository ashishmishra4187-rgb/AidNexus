// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var mobileNavToggle = document.getElementById('mobile-nav-toggle')
    var mobileNav = document.getElementById('mobile-workspace-nav')
    var selectBtns = document.querySelectorAll('.warehouse-select-btn')
    var mapPins = document.querySelectorAll('.map-warehouse-pin')
    var cards = document.querySelectorAll('.warehouse-card')

    var addWarehouseBtn = document.getElementById('add-warehouse-btn')
    var addFirstSiteBtn = document.getElementById('add-first-site-btn')
    var drawer = document.getElementById('warehouse-drawer')
    var closeDrawerBtn = document.getElementById('close-drawer-btn')
    var form = document.getElementById('add-warehouse-form')

    var nameInput = document.getElementById('drawer-name-input')
    var charCount = document.getElementById('drawer-char-count')
    var nameError = document.getElementById('drawer-name-error')
    var latInput = document.getElementById('drawer-lat-input')
    var lngInput = document.getElementById('drawer-lng-input')
    var coordError = document.getElementById('drawer-coord-error')
    var previewName = document.getElementById('drawer-preview-name')
    var previewCoords = document.getElementById('drawer-preview-coords')

    var toggleMapBtn = document.getElementById('toggle-drawer-map-btn')
    var toggleMapLabel = document.getElementById('toggle-drawer-map-label')
    var drawerMapContainer = document.getElementById('drawer-map-container')
    var placePinBtn = document.getElementById('place-pin-here-btn')
    var drawerPin = document.getElementById('drawer-pin')

    var discardDialog = document.getElementById('discard-confirm-dialog')
    var keepEditingBtn = document.getElementById('keep-editing-btn')
    var discardChangesBtn = document.getElementById('discard-changes-btn')
    var savedBanner = document.getElementById('warehouse-saved-banner')
    var savedText = document.getElementById('warehouse-saved-text')

    mobileNavToggle.addEventListener('click', function () {
      var expanded = mobileNavToggle.getAttribute('aria-expanded') === 'true'
      mobileNavToggle.setAttribute('aria-expanded', String(!expanded))
      mobileNav.hidden = expanded
    })

    function selectSite(siteId) {
      cards.forEach(function (card) {
        var isSelected = card.getAttribute('data-site-id') === siteId
        var btn = card.querySelector('.warehouse-select-btn')
        var badge = card.querySelector('.site-badge')
        var pill = card.querySelector('.selected-pill')

        card.classList.toggle('border-l-4', isSelected)
        card.classList.toggle('border-l-light-primary', isSelected)
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false')

        if (isSelected) {
          badge.className =
            'site-badge w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-label text-label-md tabular-nums flex items-center justify-center shrink-0'
          pill.classList.remove('hidden')
          pill.classList.add('inline-flex')
        } else {
          badge.className =
            'site-badge w-8 h-8 rounded-full bg-light-surface-ground border border-light-outline-variant text-light-on-surface font-label text-label-md tabular-nums flex items-center justify-center shrink-0'
          pill.classList.add('hidden')
          pill.classList.remove('inline-flex')
        }
      })

      mapPins.forEach(function (pin) {
        var isSelected = pin.getAttribute('data-site-id') === siteId
        var ring = pin.querySelector('.pin-ring')
        var bg = pin.querySelector('.pin-bg')
        var num = pin.querySelector('.pin-num')

        ring.setAttribute('fill-opacity', isSelected ? '0.18' : '0')
        if (isSelected) {
          bg.setAttribute('fill', '#006F66')
          bg.setAttribute('stroke', '#FFFFFF')
          num.setAttribute('fill', '#FFFFFF')
        } else {
          bg.setAttribute('fill', '#FFFFFF')
          bg.setAttribute('stroke', '#102D40')
          num.setAttribute('fill', '#102D40')
        }
      })
    }

    selectBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectSite(btn.getAttribute('data-site-id'))
      })
    })

    mapPins.forEach(function (pin) {
      pin.addEventListener('click', function () {
        selectSite(pin.getAttribute('data-site-id'))
      })
      pin.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          selectSite(pin.getAttribute('data-site-id'))
        }
      })
    })

    function openDrawer() {
      drawer.hidden = false
      nameInput.focus()
    }

    addWarehouseBtn.addEventListener('click', openDrawer)
    if (addFirstSiteBtn) addFirstSiteBtn.addEventListener('click', openDrawer)

    function isDrawerDirty() {
      return nameInput.value.trim().length > 0
    }

    closeDrawerBtn.addEventListener('click', function () {
      if (isDrawerDirty()) {
        discardDialog.hidden = false
        keepEditingBtn.focus()
      } else {
        drawer.hidden = true
        addWarehouseBtn.focus()
      }
    })

    keepEditingBtn.addEventListener('click', function () {
      discardDialog.hidden = true
      nameInput.focus()
    })

    discardChangesBtn.addEventListener('click', function () {
      discardDialog.hidden = true
      form.reset()
      drawer.hidden = true
      addWarehouseBtn.focus()
    })

    toggleMapBtn.addEventListener('click', function () {
      var isHidden = drawerMapContainer.hidden
      drawerMapContainer.hidden = !isHidden
      toggleMapLabel.textContent = isHidden ? 'Hide map' : 'Show map'
    })

    placePinBtn.addEventListener('click', function () {
      latInput.value = '28.6980'
      lngInput.value = '77.2685'
      drawerPin.setAttribute('transform', 'translate(200, 100)')
      previewCoords.textContent = 'Yamuna Relief Foundation · ' + latInput.value + ', ' + lngInput.value
      coordError.hidden = true
    })

    function updateDrawerPreview() {
      var remaining = 150 - nameInput.value.length
      charCount.textContent = remaining + ' left'
      previewName.textContent = nameInput.value.trim() || 'New warehouse'
      previewCoords.textContent = 'Yamuna Relief Foundation · ' + latInput.value + ', ' + lngInput.value
    }

    nameInput.addEventListener('input', updateDrawerPreview)
    latInput.addEventListener('input', updateDrawerPreview)
    lngInput.addEventListener('input', updateDrawerPreview)

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var valid = true
      if (!nameInput.value.trim()) {
        nameError.hidden = false
        valid = false
      } else {
        nameError.hidden = true
      }

      var lat = Number(latInput.value)
      var lng = Number(lngInput.value)
      if (
        isNaN(lat) ||
        isNaN(lng) ||
        lat < -90 ||
        lat > 90 ||
        lng < -180 ||
        lng > 180 ||
        !latInput.value.trim() ||
        !lngInput.value.trim()
      ) {
        coordError.hidden = false
        valid = false
      } else {
        coordError.hidden = true
      }

      if (!valid) return

      var savedName = nameInput.value.trim()
      drawer.hidden = true
      form.reset()
      savedText.textContent = savedName + ' added to Yamuna Relief Foundation.'
      savedBanner.hidden = false
      addWarehouseBtn.focus()
    })
  })()
}
