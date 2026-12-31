import { useRequestDraft } from '../../hooks/useRequestDraft'
// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var mapSvg = document.getElementById('yamuna-map-svg')
    var pin = document.getElementById('collection-pin')
    var crosshair = document.getElementById('map-crosshair')
    var latInput = document.getElementById('lat-input')
    var lngInput = document.getElementById('lng-input')
    var coordError = document.getElementById('coord-error')
    var statusBadge = document.getElementById('point-status-badge')
    var statusIcon = document.getElementById('point-status-icon')
    var statusText = document.getElementById('point-status-text')
    var recenterBtn = document.getElementById('recenter-btn')
    var useLocationBtn = document.getElementById('use-location-btn')
    var confirmBtn = document.getElementById('confirm-location-btn')
    var gpsDeniedBanner = document.getElementById('variant-gps-denied')

    var baseLat = 28.7024
    var baseLng = 77.2741

    function setCheckThisPoint() {
      statusBadge.className =
        'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container'
      statusIcon.textContent = 'info'
      statusText.textContent = 'Check this point'
    }

    function setConfirmedState() {
      statusBadge.className =
        'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container'
      statusIcon.textContent = 'check_circle'
      statusText.textContent = 'Location confirmed'
    }

    mapSvg.addEventListener('click', function (e) {
      var rect = mapSvg.getBoundingClientRect()
      var rx = (e.clientX - rect.left) / rect.width
      var ry = (e.clientY - rect.top) / rect.height
      pin.style.left = Math.round(rx * 100) + '%'
      pin.style.top = Math.round(ry * 100) + '%'

      var newLat = (baseLat + (0.5 - ry) * 0.02).toFixed(4)
      var newLng = (baseLng + (rx - 0.5) * 0.02).toFixed(4)
      latInput.value = newLat
      lngInput.value = newLng
      coordError.hidden = true
      setCheckThisPoint()
    })

    recenterBtn.addEventListener('click', function () {
      pin.style.left = '50%'
      pin.style.top = '50%'
      latInput.value = baseLat.toFixed(4)
      lngInput.value = baseLng.toFixed(4)
      coordError.hidden = true
      crosshair.hidden = false
      events.setTimeout(function () {
        crosshair.hidden = true
      }, 900)
      setCheckThisPoint()
    })

    function validateCoords() {
      var lat = parseFloat(latInput.value)
      var lng = parseFloat(lngInput.value)
      var valid = !isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180
      coordError.hidden = valid
      if (valid) {
        var rx = Math.min(0.9, Math.max(0.1, 0.5 + (lng - baseLng) / 0.02))
        var ry = Math.min(0.9, Math.max(0.1, 0.5 - (lat - baseLat) / 0.02))
        pin.style.left = Math.round(rx * 100) + '%'
        pin.style.top = Math.round(ry * 100) + '%'
        setCheckThisPoint()
      }
      return valid
    }

    latInput.addEventListener('input', validateCoords)
    lngInput.addEventListener('input', validateCoords)

    useLocationBtn.addEventListener('click', function () {
      if (!navigator.geolocation) {
        gpsDeniedBanner.hidden = false
        return
      }
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          gpsDeniedBanner.hidden = true
          latInput.value = pos.coords.latitude.toFixed(4)
          lngInput.value = pos.coords.longitude.toFixed(4)
          validateCoords()
        },
        function () {
          gpsDeniedBanner.hidden = false
        },
      )
    })

    const draft = useRequestDraft.getState()
    latInput.value = draft.lat
    lngInput.value = draft.lng
    validateCoords()
    confirmBtn.addEventListener('click', function () {
      if (validateCoords()) {
        setConfirmedState()
        useRequestDraft.setState({ lat: latInput.value, lng: lngInput.value })
        events.navigate('/review-and-submit')
      }
    })
  })()
}
