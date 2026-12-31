// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var orgData = {
      'yamuna-relief': {
        verified: true,
        allocationsCount: '3',
        oldestId: 'Allocation A-204',
        oldestItem: '120 L of drinking water',
        oldestMeta: 'For Yamuna Vihar (R-104) · Approved 11:45 IST · From East Depot',
        onHand: '300 L',
        reserved: '60 L',
        northWh: '140 units',
        southHub: '420 packets',
      },
      'east-delhi-trust': {
        verified: true,
        allocationsCount: '1',
        oldestId: 'Allocation A-209',
        oldestItem: '80 L of drinking water',
        oldestMeta: 'For Shahdara (R-108) · Approved 13:10 IST · From East Depot',
        onHand: '180 L',
        reserved: '20 L',
        northWh: '95 units',
        southHub: '210 packets',
      },
      'seva-water': {
        verified: false,
        allocationsCount: '0',
        oldestId: '—',
        oldestItem: '—',
        oldestMeta: 'Pending organization verification',
        onHand: '—',
        reserved: '—',
        northWh: '—',
        southHub: '—',
      },
    }

    var mobileNavToggle = document.getElementById('mobile-nav-toggle')
    var mobileNav = document.getElementById('mobile-workspace-nav')
    var orgSelect = document.getElementById('org-select')
    var verificationBadge = document.getElementById('org-verification-badge')
    var verificationText = document.getElementById('org-verification-text')
    var awaitingSection = document.getElementById('variant-awaiting-verification')
    var mainWorkspace = document.getElementById('main-operational-workspace')

    var navCount = document.getElementById('nav-allocations-count')
    var ctaCount = document.getElementById('cta-waiting-count')
    var awaitingLink = document.getElementById('awaiting-count-link')
    var oldestId = document.getElementById('oldest-alloc-id')
    var oldestItem = document.getElementById('oldest-alloc-item')
    var oldestMeta = document.getElementById('oldest-alloc-meta')
    var onHandEl = document.getElementById('east-depot-on-hand')
    var reservedEl = document.getElementById('east-depot-reserved')
    var northEl = document.getElementById('north-wh-stock')
    var southEl = document.getElementById('south-hub-stock')

    mobileNavToggle.addEventListener('click', function () {
      var expanded = mobileNavToggle.getAttribute('aria-expanded') === 'true'
      mobileNavToggle.setAttribute('aria-expanded', String(!expanded))
      mobileNav.hidden = expanded
    })

    orgSelect.addEventListener('change', function () {
      var key = orgSelect.value
      var next = orgData[key]
      if (!next) return

      // Clear previous numbers immediately while the next organization's balances load
      navCount.textContent = '—'
      ctaCount.textContent = '—'
      awaitingLink.textContent = 'Loading…'
      oldestId.textContent = 'Loading…'
      oldestItem.textContent = '—'
      oldestMeta.textContent = 'Loading balances…'
      onHandEl.textContent = '—'
      reservedEl.textContent = '—'
      northEl.textContent = '—'
      southEl.textContent = '—'

      events.setTimeout(function () {
        if (!next.verified) {
          verificationBadge.className =
            'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-md'
          verificationText.textContent = 'Awaiting verification'
          awaitingSection.hidden = false
          mainWorkspace.hidden = true
        } else {
          verificationBadge.className =
            'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-md'
          verificationText.textContent = 'Verified'
          awaitingSection.hidden = true
          mainWorkspace.hidden = false
        }

        navCount.textContent = next.allocationsCount
        ctaCount.textContent = next.allocationsCount
        awaitingLink.textContent = next.allocationsCount + ' awaiting'
        oldestId.textContent = next.oldestId
        oldestItem.textContent = next.oldestItem
        oldestMeta.textContent = next.oldestMeta
        onHandEl.textContent = next.onHand
        reservedEl.textContent = next.reserved
        northEl.textContent = next.northWh
        southEl.textContent = next.southHub
      }, 300)
    })
  })()
}
