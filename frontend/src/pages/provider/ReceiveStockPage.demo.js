// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var stockCatalog = {
      'east-depot': {
        name: 'East Depot',
        water: { onhand: 300, reserved: 60, unit: 'L', label: 'drinking water' },
        blankets: { onhand: 40, reserved: 10, unit: 'units', label: 'blankets' },
        ors: { onhand: 120, reserved: 0, unit: 'packets', label: 'oral rehydration salts' },
      },
      'north-warehouse': {
        name: 'North Warehouse',
        water: { onhand: 150, reserved: 30, unit: 'L', label: 'drinking water' },
        blankets: { onhand: 140, reserved: 140, unit: 'units', label: 'blankets' },
        ors: { onhand: 80, reserved: 0, unit: 'packets', label: 'oral rehydration salts' },
      },
      'south-hub': {
        name: 'South Hub',
        water: { onhand: 90, reserved: 0, unit: 'L', label: 'drinking water' },
        blankets: { onhand: 60, reserved: 20, unit: 'units', label: 'blankets' },
        ors: { onhand: 420, reserved: 0, unit: 'packets', label: 'oral rehydration salts' },
      },
    }

    var mobileNavToggle = document.getElementById('mobile-nav-toggle')
    var mobileNav = document.getElementById('mobile-workspace-nav')
    var form = document.getElementById('receive-stock-form')
    var warehouseSelect = document.getElementById('warehouse-select')
    var resourceSelect = document.getElementById('resource-select')
    var qtyInput = document.getElementById('qty-input')
    var qtyError = document.getElementById('qty-error')
    var verifyNotice = document.getElementById('verify-qty-notice')

    var unitAddon = document.getElementById('input-unit-addon')
    var catalogUnitBadge = document.getElementById('catalog-unit-badge')
    var previewDepotLabel = document.getElementById('preview-depot-label')
    var curOnhand = document.getElementById('cur-onhand')
    var afterOnhand = document.getElementById('after-onhand')
    var curReserved = document.getElementById('cur-reserved')
    var afterReserved = document.getElementById('after-reserved')
    var curAvailable = document.getElementById('cur-available')
    var afterAvailable = document.getElementById('after-available')
    var submitBtn = document.getElementById('submit-receipt-btn')

    var confirmDialog = document.getElementById('confirm-receipt-dialog')
    var confirmBody = document.getElementById('confirm-dialog-body')
    var cancelConfirmBtn = document.getElementById('cancel-confirm-btn')
    var finalConfirmBtn = document.getElementById('final-confirm-btn')
    var savedVariant = document.getElementById('variant-saved')
    var savedTitle = document.getElementById('saved-title')
    var savedReloadedText = document.getElementById('saved-reloaded-text')

    var needsVerification = false
    var isSaving = false

    mobileNavToggle.addEventListener('click', function () {
      var expanded = mobileNavToggle.getAttribute('aria-expanded') === 'true'
      mobileNavToggle.setAttribute('aria-expanded', String(!expanded))
      mobileNav.hidden = expanded
    })

    function updatePreview() {
      var whKey = warehouseSelect.value
      var resKey = resourceSelect.value
      var wh = stockCatalog[whKey]
      var item = wh[resKey]
      var qty = Number(qtyInput.value)
      var isPositiveInt = Number.isInteger(qty) && qty >= 1

      unitAddon.textContent = item.unit
      catalogUnitBadge.textContent = 'Catalog unit: ' + item.unit
      previewDepotLabel.textContent = wh.name

      var curAvail = item.onhand - item.reserved
      curOnhand.textContent = item.onhand + ' ' + item.unit
      curReserved.textContent = item.reserved + ' ' + item.unit
      curAvailable.textContent = curAvail + ' ' + item.unit

      if (needsVerification || !isPositiveInt) {
        afterOnhand.textContent = '—'
        afterReserved.textContent = '—'
        afterAvailable.textContent = '—'
        submitBtn.textContent = 'Verify quantity for ' + wh.name
      } else {
        afterOnhand.textContent = item.onhand + qty + ' ' + item.unit
        afterReserved.textContent = item.reserved + ' ' + item.unit
        afterAvailable.textContent = curAvail + qty + ' ' + item.unit
        submitBtn.textContent = 'Add ' + qty + ' ' + item.unit + ' to ' + wh.name
      }
    }

    warehouseSelect.addEventListener('change', function () {
      needsVerification = true
      verifyNotice.hidden = false
      qtyInput.value = ''
      updatePreview()
      qtyInput.focus()
    })

    resourceSelect.addEventListener('change', function () {
      needsVerification = false
      verifyNotice.hidden = true
      updatePreview()
    })

    qtyInput.addEventListener('input', function () {
      needsVerification = false
      verifyNotice.hidden = true
      qtyError.hidden = true
      updatePreview()
    })

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      if (isSaving) return

      var qty = Number(qtyInput.value)
      if (!Number.isInteger(qty) || qty < 1) {
        qtyError.hidden = false
        qtyInput.focus()
        return
      }

      var wh = stockCatalog[warehouseSelect.value]
      var item = wh[resourceSelect.value]
      confirmBody.textContent =
        'Add ' +
        qty +
        ' ' +
        item.unit +
        ' of ' +
        item.label +
        ' to ' +
        wh.name +
        '? On hand will rise from ' +
        item.onhand +
        ' ' +
        item.unit +
        ' to ' +
        (item.onhand + qty) +
        ' ' +
        item.unit +
        '.'
      confirmDialog.hidden = false
      finalConfirmBtn.focus()
    })

    cancelConfirmBtn.addEventListener('click', function () {
      confirmDialog.hidden = true
      submitBtn.focus()
    })

    finalConfirmBtn.addEventListener('click', function () {
      if (isSaving) return
      isSaving = true
      finalConfirmBtn.disabled = true
      submitBtn.disabled = true

      var wh = stockCatalog[warehouseSelect.value]
      var item = wh[resourceSelect.value]
      var qty = Number(qtyInput.value)

      item.onhand += qty
      var newAvail = item.onhand - item.reserved

      confirmDialog.hidden = true
      savedTitle.textContent = 'Added ' + qty + ' ' + item.unit + ' to ' + wh.name
      savedReloadedText.textContent =
        'Reloaded balances: ' +
        item.onhand +
        ' ' +
        item.unit +
        ' on hand · ' +
        item.reserved +
        ' ' +
        item.unit +
        ' reserved · ' +
        newAvail +
        ' ' +
        item.unit +
        ' available.'
      savedVariant.hidden = false
      updatePreview()
      isSaving = false
      finalConfirmBtn.disabled = false
      submitBtn.disabled = false
    })
  })()
}
