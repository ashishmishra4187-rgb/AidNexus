// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var ledgerData = {
      'east-water': {
        warehouse: 'East Depot',
        resource: 'Drinking water',
        onhand: '300 L',
        reserved: '60 L',
        available: '240 L',
      },
      'north-blankets': {
        warehouse: 'North Warehouse',
        resource: 'Blankets',
        onhand: '140 units',
        reserved: '140 units',
        available: '0 units',
      },
      'south-ors': {
        warehouse: 'South Hub',
        resource: 'Oral rehydration salts',
        onhand: '420 packets',
        reserved: '0 packets',
        available: '420 packets',
      },
      'east-tarpaulins': {
        warehouse: 'East Depot',
        resource: 'Tarpaulins',
        onhand: '0 units',
        reserved: '0 units',
        available: '0 units',
      },
    }

    var mobileNavToggle = document.getElementById('mobile-nav-toggle')
    var mobileNav = document.getElementById('mobile-workspace-nav')
    var warehouseFilter = document.getElementById('filter-warehouse')
    var resourceFilter = document.getElementById('filter-resource')
    var noResultsSection = document.getElementById('variant-no-stock-results')
    var resetFiltersBtn = document.getElementById('reset-stock-filters-btn')

    var detailDrawer = document.getElementById('row-detail-drawer')
    var closeDetailBtn = document.getElementById('close-detail-btn')
    var detailTriggers = document.querySelectorAll('.row-detail-trigger')

    mobileNavToggle.addEventListener('click', function () {
      var expanded = mobileNavToggle.getAttribute('aria-expanded') === 'true'
      mobileNavToggle.setAttribute('aria-expanded', String(!expanded))
      mobileNav.hidden = expanded
    })

    function applyFilters() {
      var wh = warehouseFilter.value
      var res = resourceFilter.value
      var visibleCount = 0

      document.querySelectorAll('.ledger-row, .mobile-ledger-card').forEach(function (el) {
        var matchWh = wh === 'all' || el.getAttribute('data-warehouse') === wh
        var matchRes = res === 'all' || el.getAttribute('data-resource') === res
        var show = matchWh && matchRes
        el.hidden = !show
        if (show && el.classList.contains('ledger-row')) visibleCount++
      })

      noResultsSection.hidden = visibleCount > 0
    }

    warehouseFilter.addEventListener('change', applyFilters)
    resourceFilter.addEventListener('change', applyFilters)
    resetFiltersBtn.addEventListener('click', function () {
      warehouseFilter.value = 'all'
      resourceFilter.value = 'all'
      applyFilters()
    })

    detailTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-row-id')
        var item = ledgerData[id]
        if (!item) return
        document.getElementById('detail-warehouse').textContent = item.warehouse
        document.getElementById('detail-resource').textContent = item.resource
        document.getElementById('detail-onhand').textContent = item.onhand
        document.getElementById('detail-reserved').textContent = item.reserved
        document.getElementById('detail-available').textContent = item.available
        detailDrawer.hidden = false
        closeDetailBtn.focus()
      })
    })

    closeDetailBtn.addEventListener('click', function () {
      detailDrawer.hidden = true
    })
  })()
}
