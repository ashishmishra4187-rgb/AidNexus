// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    let mode = 'single' // 'single' | 'batch'
    let shortageSimulated = false
    let needsFreshReview = false

    const singleRows = [
      { warehouse: 'East Depot', planned: 60, available: 60, distanceKm: '2.4 km' },
      { warehouse: 'North Depot', planned: 40, available: 40, distanceKm: '4.1 km' },
    ]

    const batchRows = [
      { warehouse: 'East Depot', planned: 100, available: 100, distanceKm: '2.4 km' },
      { warehouse: 'North Depot', planned: 60, available: 60, distanceKm: '4.1 km' },
      { warehouse: 'Central Warehouse', planned: 20, available: 20, distanceKm: '5.8 km' },
    ]

    const modeSingleBtn = document.getElementById('mode-single-btn')
    const modeBatchBtn = document.getElementById('mode-batch-btn')
    const glanceQuestion = document.getElementById('glance-question')
    const glanceAnswer = document.getElementById('glance-answer')
    const targetBadge = document.getElementById('target-badge')
    const strategyNote = document.getElementById('strategy-note')
    const coverageSummary = document.getElementById('coverage-summary')
    const batchInfoPill = document.getElementById('batch-info-pill')

    const seg1 = document.getElementById('strip-seg-1')
    const seg2 = document.getElementById('strip-seg-2')
    const segGap = document.getElementById('strip-seg-gap')
    const leg1 = document.getElementById('legend-seg-1')
    const leg2 = document.getElementById('legend-seg-2')
    const legGapItem = document.getElementById('legend-gap-item')
    const legGapText = document.getElementById('legend-gap-text')

    const tbody = document.getElementById('proposals-tbody')
    const mobileCards = document.getElementById('proposals-mobile-cards')

    const reserveBtn = document.getElementById('reserve-stock-btn')
    const mobileReserveBtn = document.getElementById('mobile-reserve-btn')
    const mobileSummaryLabel = document.getElementById('mobile-summary-label')
    const mobileShortageLabel = document.getElementById('mobile-shortage-label')

    const staleBanner = document.getElementById('stale-plan-banner')
    const reservedBanner = document.getElementById('reserved-banner')
    const reservedText = document.getElementById('reserved-banner-text')

    const reserveModal = document.getElementById('reserve-confirm-modal')
    const modalBody = document.getElementById('reserve-modal-body')
    const modalDepot1 = document.getElementById('modal-depot-1')
    const modalDepot2 = document.getElementById('modal-depot-2')
    const modalTotal = document.getElementById('modal-total')
    const modalConfirmBtn = document.getElementById('reserve-confirm-btn')

    const simulateShortageBtn = document.getElementById('simulate-shortage-btn')

    function getCurrentData() {
      if (mode === 'batch') {
        return {
          needed: 180,
          rows: batchRows,
          totalPlanned: 180,
          shortage: 0,
        }
      }
      if (shortageSimulated) {
        return {
          needed: 100,
          rows: [
            { warehouse: 'East Depot', planned: 60, available: 60, distanceKm: '2.4 km' },
            { warehouse: 'North Depot', planned: 20, available: 20, distanceKm: '4.1 km' },
          ],
          totalPlanned: 80,
          shortage: 20,
        }
      }
      return {
        needed: 100,
        rows: singleRows,
        totalPlanned: 100,
        shortage: 0,
      }
    }

    function render() {
      const data = getCurrentData()

      if (mode === 'batch') {
        glanceQuestion.textContent = 'Can the available depots cover the 180 L water batch?'
        glanceAnswer.textContent =
          'Yes — batch optimization balances East Depot, North Depot, and Central Warehouse across 3 verified requests.'
        targetBadge.textContent = 'Water batch · 180 L needed'
        strategyNote.textContent = 'Batch optimization across verified water requests'
        batchInfoPill.hidden = false

        seg1.style.width = '56%'
        seg1.textContent = '100'
        seg2.style.width = '44%'
        seg2.textContent = '80'
        segGap.hidden = true
        leg1.textContent = '100 L East Depot'
        leg2.textContent = '80 L North + Central'
        legGapItem.hidden = true
      } else if (shortageSimulated) {
        glanceQuestion.textContent = 'Can the available depots cover all 100 litres?'
        glanceAnswer.textContent = 'No — only 80 L is available across eligible depots, leaving 20 L unmet.'
        targetBadge.textContent = 'R-104 · 100 L needed'
        strategyNote.textContent = 'Nearest eligible depots ordered by straight-line distance'
        batchInfoPill.hidden = true

        seg1.style.width = '60%'
        seg1.textContent = '60'
        seg2.style.width = '20%'
        seg2.textContent = '20'
        segGap.hidden = false
        segGap.style.width = '20%'
        segGap.textContent = '20 unmet'
        leg1.textContent = '60 L East Depot'
        leg2.textContent = '20 L North Depot'
        legGapItem.hidden = false
        legGapText.textContent = '20 L unmet'
      } else {
        glanceQuestion.textContent = 'Can the available depots cover all 100 litres?'
        glanceAnswer.textContent =
          'Yes — 60 L East Depot plus 40 L North Depot covers verified request R-104 (Drinking water, High urgency).'
        targetBadge.textContent = 'R-104 · 100 L needed'
        strategyNote.textContent = 'Nearest eligible depots ordered by straight-line distance'
        batchInfoPill.hidden = true

        seg1.style.width = '60%'
        seg1.textContent = '60'
        seg2.style.width = '40%'
        seg2.textContent = '40'
        segGap.hidden = true
        leg1.textContent = '60 L East Depot'
        leg2.textContent = '40 L North Depot'
        legGapItem.hidden = true
      }

      coverageSummary.textContent =
        data.totalPlanned +
        ' L planned · ' +
        (data.shortage > 0 ? data.shortage + ' L unmet' : '0 L shortage')
      mobileSummaryLabel.textContent = data.totalPlanned + ' L planned'
      mobileShortageLabel.textContent = data.shortage > 0 ? data.shortage + ' L unmet' : '0 L shortage'

      const reserveLabel =
        data.totalPlanned === 100 && mode === 'single'
          ? 'Reserve 100 L'
          : 'Reserve ' + data.totalPlanned + ' L'
      reserveBtn.textContent = reserveLabel
      mobileReserveBtn.textContent = reserveLabel
      reserveBtn.disabled = needsFreshReview
      mobileReserveBtn.disabled = needsFreshReview
      staleBanner.hidden = !needsFreshReview

      tbody.innerHTML = data.rows
        .map(
          (r) =>
            '<tr class="hover:bg-light-surface-ground transition-colors">' +
            '<td class="py-md px-md font-label text-label-md text-light-on-surface font-semibold">' +
            r.warehouse +
            '</td>' +
            '<td class="py-md px-md font-label text-label-md text-light-on-surface font-semibold text-right tabular-nums">' +
            r.planned +
            ' L</td>' +
            '<td class="py-md px-md font-body text-body-md text-light-on-surface-variant text-right tabular-nums">' +
            r.available +
            ' L</td>' +
            '<td class="py-md px-md font-body text-body-md text-light-on-surface-variant text-right tabular-nums">' +
            r.distanceKm +
            '</td>' +
            '</tr>',
        )
        .join('')

      mobileCards.innerHTML = data.rows
        .map(
          (r) =>
            '<div class="p-md flex items-center justify-between gap-md">' +
            '<div class="min-w-0">' +
            '<div class="font-label text-label-md text-light-on-surface font-semibold">' +
            r.warehouse +
            '</div>' +
            '<div class="mt-xs font-body text-body-md text-light-on-surface-variant tabular-nums">' +
            r.distanceKm +
            ' · ' +
            r.available +
            ' L eligible</div>' +
            '</div>' +
            '<span class="shrink-0 font-label text-label-md text-light-primary font-semibold tabular-nums">' +
            r.planned +
            ' L</span>' +
            '</div>',
        )
        .join('')
    }

    function setMode(nextMode) {
      mode = nextMode
      const isSingle = mode === 'single'
      modeSingleBtn.setAttribute('aria-selected', String(isSingle))
      modeBatchBtn.setAttribute('aria-selected', String(!isSingle))

      if (isSingle) {
        modeSingleBtn.className =
          'min-h-2xl px-md rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
        modeBatchBtn.className =
          'min-h-2xl px-md rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
      } else {
        modeBatchBtn.className =
          'min-h-2xl px-md rounded-sm bg-light-primary-container text-light-on-primary-container font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
        modeSingleBtn.className =
          'min-h-2xl px-md rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
      }
      needsFreshReview = false
      render()
    }

    modeSingleBtn.addEventListener('click', () => setMode('single'))
    modeBatchBtn.addEventListener('click', () => setMode('batch'))

    simulateShortageBtn.addEventListener('click', () => {
      shortageSimulated = !shortageSimulated
      simulateShortageBtn.textContent = shortageSimulated ? 'Restore 100 L stock' : 'Test 80 L stock'
      needsFreshReview = true
      render()
    })

    function runFreshPreview() {
      needsFreshReview = false
      render()
    }

    document.getElementById('preview-plan-btn').addEventListener('click', runFreshPreview)
    document.getElementById('mobile-preview-btn').addEventListener('click', runFreshPreview)
    document.getElementById('refresh-plan-btn').addEventListener('click', runFreshPreview)

    function openReserveModal() {
      if (needsFreshReview) return
      const data = getCurrentData()
      modalDepot1.textContent = data.rows[0].planned + ' L'
      modalDepot2.textContent = data.rows[1].planned + ' L'
      modalTotal.textContent = data.totalPlanned + ' L'
      modalBody.textContent = 'Reserving ' + data.totalPlanned + ' L holds stock until dispatch is assigned.'
      modalConfirmBtn.textContent =
        data.totalPlanned === 100 && mode === 'single'
          ? 'Reserve 100 L'
          : 'Reserve ' + data.totalPlanned + ' L'
      reserveModal.hidden = false
      document.getElementById('reserve-cancel-btn').focus()
    }

    reserveBtn.addEventListener('click', openReserveModal)
    mobileReserveBtn.addEventListener('click', openReserveModal)

    document.getElementById('reserve-cancel-btn').addEventListener('click', () => {
      reserveModal.hidden = true
    })
    document.getElementById('reserve-confirm-backdrop').addEventListener('click', () => {
      reserveModal.hidden = true
    })

    modalConfirmBtn.addEventListener('click', () => {
      const data = getCurrentData()
      reserveModal.hidden = true
      reservedText.textContent =
        'Reserved ' +
        data.totalPlanned +
        ' L (' +
        data.rows.map((r) => r.planned + ' L ' + r.warehouse).join(' + ') +
        ').'
      reservedBanner.hidden = false
    })

    document.getElementById('dismiss-reserved-btn').addEventListener('click', () => {
      reservedBanner.hidden = true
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

    render()
  })()
}
