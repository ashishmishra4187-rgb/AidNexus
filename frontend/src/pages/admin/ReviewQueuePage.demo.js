// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    let items = [
      {
        id: 'R-112',
        resource: 'Rescue boats',
        qty: '2 boats',
        people: 140,
        urgency: 'Critical',
        state: 'Pending review',
        sector: 'Civil Lines',
        note: 'Submitted by field volunteer at North Ring Road checkpoint. Water level rising near Yamuna flood plain.',
      },
      {
        id: 'R-109',
        resource: 'Drinking water',
        qty: '400 L',
        people: 320,
        urgency: 'Critical',
        state: 'Pending review',
        sector: 'Yamuna Bank',
        note: 'Shelter tank depleted; 320 residents awaiting potable supply.',
      },
      {
        id: 'R-115',
        resource: 'Medical kits',
        qty: '18 kits',
        people: 85,
        urgency: 'Critical',
        state: 'Pending review',
        sector: 'Kashmere Gate',
        note: 'Clinic reported waterborne illness cases.',
      },
      {
        id: 'R-121',
        resource: 'Rescue boats',
        qty: '1 boat',
        people: 64,
        urgency: 'Critical',
        state: 'Needs info',
        sector: 'Wazirabad',
        note: 'Awaiting exact boat launch coordinates.',
      },
      {
        id: 'R-104',
        resource: 'Drinking water',
        qty: '100 L',
        people: 95,
        urgency: 'High',
        state: 'Pending review',
        sector: 'East Depot',
        note: 'Co-located staging request near Vikas Marg.',
      },
      {
        id: 'R-118',
        resource: 'Dry rations',
        qty: '210 packs',
        people: 210,
        urgency: 'High',
        state: 'Confirmed',
        sector: 'Mayur Vihar',
        note: 'Confirmed by camp lead; ready for allocation.',
      },
      {
        id: 'R-124',
        resource: 'Medical kits',
        qty: '12 kits',
        people: 48,
        urgency: 'High',
        state: 'Pending review',
        sector: 'Shakarpur',
        note: 'First-aid replenishment requested.',
      },
      {
        id: 'R-127',
        resource: 'Dry rations',
        qty: '150 packs',
        people: 150,
        urgency: 'Medium',
        state: 'Pending review',
        sector: 'Preet Vihar',
        note: 'Standard 48-hour dry ration pack.',
      },
    ]

    const totalUnfilteredBase = 100
    let totalUnfilteredRemaining = 100
    let selectedId = 'R-112'

    let sortCriticalFirst = true

    const fUrgency = document.getElementById('filter-urgency')
    const fState = document.getElementById('filter-state')
    const fResource = document.getElementById('filter-resource')
    const tbody = document.getElementById('desktop-queue-tbody')
    const mobileCards = document.getElementById('mobile-queue-cards')
    const emptyState = document.getElementById('queue-empty-state')
    const mainContainer = document.getElementById('queue-main-container')
    const liveRegion = document.getElementById('queue-live-region')

    function urgencyRank(u) {
      return u === 'Critical' ? 0 : u === 'High' ? 1 : 2
    }

    function urgencyCellHtml(u) {
      if (u === 'Critical') {
        return '<span class="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm font-semibold w-[104px]"><span class="material-symbols-outlined" style="font-size: 14px;" aria-hidden="true">warning</span><span>Critical</span></span>'
      }
      if (u === 'High') {
        return '<span class="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm font-semibold w-[104px]"><span>High</span></span>'
      }
      return '<span class="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm font-semibold w-[104px]"><span>Medium</span></span>'
    }

    function isUnfiltered() {
      return fUrgency.value === 'all' && fState.value === 'all' && fResource.value === 'all'
    }

    function activeFilterCount() {
      let c = 0
      if (fUrgency.value !== 'all') c++
      if (fState.value !== 'all') c++
      if (fResource.value !== 'all') c++
      return c
    }

    function getFiltered() {
      const list = items.filter((r) => {
        if (fUrgency.value !== 'all' && r.urgency !== fUrgency.value) return false
        if (fState.value !== 'all' && r.state !== fState.value) return false
        if (fResource.value !== 'all' && r.resource !== fResource.value) return false
        return true
      })
      list.sort((a, b) =>
        sortCriticalFirst
          ? urgencyRank(a.urgency) - urgencyRank(b.urgency)
          : urgencyRank(b.urgency) - urgencyRank(a.urgency),
      )
      return list
    }

    function updateInspection(item) {
      if (!item) return
      document.getElementById('inspect-id').textContent = item.id
      document.getElementById('inspect-resource').textContent = item.resource
      document.getElementById('inspect-qty').textContent = item.qty
      document.getElementById('inspect-people').textContent = String(item.people)
      document.getElementById('inspect-sector-state').textContent = item.sector + ' · ' + item.state
      document.getElementById('inspect-notes').textContent = item.note

      const badge = document.getElementById('inspect-urgency-badge')
      if (item.urgency === 'Critical') {
        badge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm font-semibold'
        badge.innerHTML =
          '<span class="material-symbols-outlined" style="font-size: 14px;" aria-hidden="true">warning</span><span>Critical</span>'
      } else if (item.urgency === 'High') {
        badge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-high-container text-on-high-container font-label text-label-sm font-semibold'
        badge.innerHTML = '<span>High</span>'
      } else {
        badge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm font-semibold'
        badge.innerHTML = '<span>Medium</span>'
      }
    }

    function render(focusSelectedRow) {
      const filtered = getFiltered()
      const unfiltered = isUnfiltered()
      const fCount = activeFilterCount()

      document.getElementById('mobile-filter-count').textContent = String(fCount)
      document.getElementById('mobile-clear-filters-btn').hidden = fCount === 0

      const countText =
        unfiltered && totalUnfilteredRemaining === totalUnfilteredBase
          ? '1-25 of 100'
          : unfiltered
            ? '1-' + Math.min(25, totalUnfilteredRemaining) + ' of ' + totalUnfilteredRemaining
            : filtered.length + ' matching'

      document.getElementById('desktop-result-count').textContent = countText
      document.getElementById('mobile-result-count').textContent = countText
      document.getElementById('pagination-range-label').textContent = unfiltered
        ? 'Showing ' + countText
        : 'Showing ' + filtered.length + ' filtered'

      if (filtered.length === 0) {
        mainContainer.hidden = true
        emptyState.hidden = false
        return
      }
      mainContainer.hidden = false
      emptyState.hidden = true

      if (!filtered.some((r) => r.id === selectedId)) {
        selectedId = filtered[0].id
      }

      tbody.innerHTML = filtered
        .map((r) => {
          const isSel = r.id === selectedId
          return (
            '<tr tabindex="0" data-row-id="' +
            r.id +
            '" aria-selected="' +
            (isSel ? 'true' : 'false') +
            '" class="queue-table-row cursor-pointer transition-colors ' +
            (isSel ? 'bg-light-primary-container/60' : 'bg-light-surface hover:bg-light-surface-ground') +
            ' focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary">' +
            '<td class="px-md py-sm font-label text-label-md text-light-on-surface font-semibold tabular-nums">' +
            r.id +
            '</td>' +
            '<td class="px-md py-sm font-body text-body-md text-light-on-surface">' +
            r.resource +
            '</td>' +
            '<td class="px-md py-sm font-body text-body-md text-light-on-surface tabular-nums">' +
            r.qty +
            '</td>' +
            '<td class="px-md py-sm font-body text-body-md text-light-on-surface-variant tabular-nums">' +
            r.people +
            '</td>' +
            '<td class="px-md py-sm w-[144px]">' +
            urgencyCellHtml(r.urgency) +
            '</td>' +
            '<td class="px-md py-sm font-label text-label-sm text-light-on-surface-variant">' +
            r.state +
            '</td>' +
            '</tr>'
          )
        })
        .join('')

      mobileCards.innerHTML = filtered
        .map((r) => {
          const isSel = r.id === selectedId
          return (
            '<button type="button" data-row-id="' +
            r.id +
            '" class="queue-card w-full text-left p-md rounded-md border ' +
            (isSel
              ? 'border-light-primary bg-light-primary-container/40'
              : 'border-light-outline-variant bg-light-surface') +
            ' flex flex-col gap-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">' +
            '<div class="flex items-center justify-between gap-sm">' +
            '<span class="font-label text-label-md text-light-on-surface font-semibold tabular-nums">' +
            r.id +
            ' · ' +
            r.resource +
            '</span>' +
            urgencyCellHtml(r.urgency) +
            '</div>' +
            '<div class="flex items-center justify-between gap-sm font-body text-body-md text-light-on-surface-variant tabular-nums">' +
            '<span>' +
            r.qty +
            ' · ' +
            r.people +
            ' people</span>' +
            '<span>' +
            r.state +
            '</span>' +
            '</div>' +
            '</button>'
          )
        })
        .join('')

      const selectedItem = filtered.find((r) => r.id === selectedId) || filtered[0]
      updateInspection(selectedItem)

      document.querySelectorAll('.queue-table-row, .queue-card').forEach((el) => {
        el.addEventListener('click', () => {
          selectedId = el.dataset.rowId
          render(false)
        })
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            selectedId = el.dataset.rowId
            render(false)
          }
        })
      })

      if (focusSelectedRow) {
        const nextRow = tbody.querySelector('[data-row-id="' + selectedId + '"]')
        if (nextRow) nextRow.focus()
      }
    }

    document.getElementById('complete-review-btn').addEventListener('click', () => {
      const filteredBefore = getFiltered()
      const idx = filteredBefore.findIndex((r) => r.id === selectedId)
      const completedId = selectedId
      items = items.filter((r) => r.id !== completedId)
      totalUnfilteredRemaining = Math.max(0, totalUnfilteredRemaining - 1)

      const filteredAfter = getFiltered()
      if (filteredAfter.length > 0) {
        const nextIdx = Math.min(idx, filteredAfter.length - 1)
        selectedId = filteredAfter[nextIdx].id
      }
      liveRegion.textContent =
        'Review completed for ' + completedId + '. ' + totalUnfilteredRemaining + ' requests remaining.'
      render(true)
    })

    document.getElementById('sort-urgency-btn').addEventListener('click', () => {
      sortCriticalFirst = !sortCriticalFirst
      document.getElementById('sort-urgency-arrow').textContent = sortCriticalFirst
        ? 'arrow_downward'
        : 'arrow_upward'
      render(false)
    })

    ;[fUrgency, fState, fResource].forEach((sel) => {
      sel.addEventListener('change', () => render(false))
    })

    function clearAllFilters() {
      fUrgency.value = 'all'
      fState.value = 'all'
      fResource.value = 'all'
      render(false)
    }

    document.getElementById('clear-filters-btn').addEventListener('click', clearAllFilters)
    document.getElementById('mobile-clear-filters-btn').addEventListener('click', clearAllFilters)
    document.getElementById('empty-clear-btn').addEventListener('click', clearAllFilters)

    document.getElementById('close-inspect-btn').addEventListener('click', () => {
      document.getElementById('inspection-drawer').hidden = true
    })

    // Mobile filter sheet
    const mobileFilterSheet = document.getElementById('mobile-filter-sheet')
    document.getElementById('mobile-filter-btn').addEventListener('click', () => {
      document.getElementById('m-filter-urgency').value = fUrgency.value
      document.getElementById('m-filter-state').value = fState.value
      document.getElementById('m-filter-resource').value = fResource.value
      mobileFilterSheet.hidden = false
    })
    document.getElementById('mobile-filter-close').addEventListener('click', () => {
      mobileFilterSheet.hidden = true
    })
    document.getElementById('mobile-filter-backdrop').addEventListener('click', () => {
      mobileFilterSheet.hidden = true
    })
    document.getElementById('m-filter-reset').addEventListener('click', () => {
      clearAllFilters()
      mobileFilterSheet.hidden = true
    })
    document.getElementById('m-filter-apply').addEventListener('click', () => {
      fUrgency.value = document.getElementById('m-filter-urgency').value
      fState.value = document.getElementById('m-filter-state').value
      fResource.value = document.getElementById('m-filter-resource').value
      mobileFilterSheet.hidden = true
      render(false)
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

    render(false)
  })()
}
