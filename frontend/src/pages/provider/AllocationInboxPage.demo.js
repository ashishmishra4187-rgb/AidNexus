// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var allocations = {
      'A-61': {
        id: 'A-61',
        req: 'R-104',
        warehouse: 'East Depot',
        item: 'drinking water',
        amount: '60 L',
        status: 'approved',
        own: true,
      },
      'A-59': {
        id: 'A-59',
        req: 'R-102',
        warehouse: 'North Warehouse',
        item: 'blankets',
        amount: '40 units',
        status: 'approved',
        own: true,
      },
      'A-58': {
        id: 'A-58',
        req: 'R-099',
        warehouse: 'East Depot',
        item: 'drinking water',
        amount: '100 L',
        status: 'accepted',
        own: true,
      },
      'A-55': {
        id: 'A-55',
        req: 'R-091',
        warehouse: 'South Hub',
        item: 'oral rehydration salts',
        amount: '80 packets',
        status: 'issued',
        own: true,
      },
      'A-52': {
        id: 'A-52',
        req: 'R-088',
        warehouse: 'East Depot',
        item: 'drinking water',
        amount: '50 L',
        status: 'released',
        own: true,
      },
    }

    var selectedId = 'A-61'
    var mobileNavToggle = document.getElementById('mobile-nav-toggle')
    var mobileNav = document.getElementById('mobile-workspace-nav')
    var groupTabs = document.querySelectorAll('.group-tab')
    var rows = document.querySelectorAll('.alloc-row')
    var detailPanel = document.getElementById('allocation-detail-panel')
    var closeMobileDetailBtn = document.getElementById('close-mobile-detail-btn')

    var detailStatusPill = document.getElementById('detail-status-pill')
    var detailCommitment = document.getElementById('detail-commitment')
    var detailAllocRef = document.getElementById('detail-alloc-ref')
    var detailReqRef = document.getElementById('detail-req-ref')
    var detailWarehouse = document.getElementById('detail-warehouse')
    var detailAmount = document.getElementById('detail-amount')
    var detailAcceptAction = document.getElementById('detail-accept-action')
    var detailAcceptedState = document.getElementById('detail-accepted-state')
    var acceptBtn = document.getElementById('accept-alloc-btn')

    var confirmDialog = document.getElementById('confirm-accept-dialog')
    var cancelAcceptBtn = document.getElementById('cancel-accept-btn')
    var finalAcceptBtn = document.getElementById('final-accept-btn')

    mobileNavToggle.addEventListener('click', function () {
      var expanded = mobileNavToggle.getAttribute('aria-expanded') === 'true'
      mobileNavToggle.setAttribute('aria-expanded', String(!expanded))
      mobileNav.hidden = expanded
    })

    function renderDetail(id, openMobileOverlay) {
      selectedId = id
      var a = allocations[id]
      if (!a) return

      rows.forEach(function (r) {
        var isSelected = r.getAttribute('data-alloc-id') === id
        r.setAttribute('aria-pressed', isSelected ? 'true' : 'false')
        r.classList.toggle('bg-light-primary-container', isSelected)
        r.classList.toggle('border-l-4', isSelected)
        r.classList.toggle('border-l-light-primary', isSelected)
        if (!isSelected && a.status !== 'released') {
          r.classList.add('bg-light-surface')
        }
      })

      detailCommitment.textContent = 'Set aside ' + a.amount + ' of ' + a.item + ' at ' + a.warehouse
      detailAllocRef.textContent = a.id
      detailReqRef.textContent = a.req
      detailWarehouse.textContent = a.warehouse
      detailAmount.textContent = a.amount
      acceptBtn.textContent = 'Accept ' + a.amount + ' allocation'

      if (a.status === 'approved' && a.own) {
        detailStatusPill.textContent = 'Approved'
        detailStatusPill.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm self-start'
        detailAcceptAction.hidden = false
        detailAcceptedState.hidden = true
      } else if (a.status === 'accepted') {
        detailStatusPill.textContent = 'Accepted'
        detailStatusPill.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm self-start'
        detailAcceptAction.hidden = true
        detailAcceptedState.hidden = false
      } else if (a.status === 'issued') {
        detailStatusPill.textContent = 'Issued'
        detailStatusPill.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm self-start'
        detailAcceptAction.hidden = true
        detailAcceptedState.hidden = true
      } else {
        detailStatusPill.textContent = 'Released (inactive)'
        detailStatusPill.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm self-start'
        detailAcceptAction.hidden = true
        detailAcceptedState.hidden = true
      }

      if (openMobileOverlay && window.innerWidth < 1024) {
        detailPanel.classList.remove('hidden')
        detailPanel.classList.add('fixed', 'inset-0', 'z-40', 'flex', 'overflow-y-auto')
      }
    }

    groupTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var group = tab.getAttribute('data-group')
        groupTabs.forEach(function (t) {
          var isSel = t === tab
          t.setAttribute('aria-selected', isSel ? 'true' : 'false')
          t.classList.toggle('bg-light-primary', isSel)
          t.classList.toggle('text-light-on-primary', isSel)
          t.classList.toggle('text-light-on-surface-variant', !isSel)
        })

        rows.forEach(function (r) {
          var rGroup = r.getAttribute('data-group')
          r.hidden = !(group === 'all' || rGroup === group)
        })
      })
    })

    rows.forEach(function (r) {
      r.addEventListener('click', function () {
        renderDetail(r.getAttribute('data-alloc-id'), true)
      })
    })

    closeMobileDetailBtn.addEventListener('click', function () {
      detailPanel.classList.add('hidden')
      detailPanel.classList.remove('fixed', 'inset-0', 'z-40', 'flex', 'overflow-y-auto')
    })

    acceptBtn.addEventListener('click', function () {
      confirmDialog.hidden = false
      finalAcceptBtn.focus()
    })

    cancelAcceptBtn.addEventListener('click', function () {
      confirmDialog.hidden = true
      acceptBtn.focus()
    })

    finalAcceptBtn.addEventListener('click', function () {
      var a = allocations[selectedId]
      if (!a) return
      a.status = 'accepted'
      confirmDialog.hidden = true
      renderDetail(selectedId, false)
    })
  })()
}
