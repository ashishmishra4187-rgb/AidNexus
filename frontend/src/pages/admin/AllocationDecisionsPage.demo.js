// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const allocations = [
      {
        id: 'AL-401',
        warehouse: 'East Depot',
        qty: 60,
        status: 'Reserved',
        expiryKnown: true,
        expiryText: 'Hold expires at 14:48 IST (22 min remaining)',
        expired: false,
      },
      {
        id: 'AL-402',
        warehouse: 'North Depot',
        qty: 20,
        status: 'Approved',
        expiryKnown: false,
        expiryText: 'Provider acceptance follows approval.',
        expired: false,
      },
      {
        id: 'AL-403',
        warehouse: 'Central Relief Hub',
        qty: 20,
        status: 'Accepted',
        expiryKnown: false,
        expiryText: 'Ready for vehicle and volunteer assignment.',
        expired: false,
      },
    ]

    let expandedId = 'AL-401'
    let splitOpen = true
    let splitQtyInputVal = '20'
    let releaseTargetId = null

    const listEl = document.getElementById('r104-allocations-list')
    const totalEl = document.getElementById('r104-allocated-total')
    const statusBanner = document.getElementById('action-status-banner')
    const statusText = document.getElementById('action-status-text')

    const releaseModal = document.getElementById('release-confirm-modal')
    const releaseBody = document.getElementById('release-modal-body')
    const releaseConfirmBtn = document.getElementById('release-confirm-btn')

    const sheetRef = document.getElementById('sheet-alloc-ref')
    const sheetExpiry = document.getElementById('sheet-alloc-expiry')
    const sheetBadge = document.getElementById('sheet-alloc-badge')
    const sheetApprove = document.getElementById('sheet-approve-btn')
    const sheetSplit = document.getElementById('sheet-split-btn')
    const sheetRelease = document.getElementById('sheet-release-btn')

    function getStatusChip(status, expired) {
      if (expired && status === 'Reserved') {
        return '<span class="inline-flex items-center px-sm py-xs rounded-full bg-critical-container text-on-critical-container font-label text-label-sm font-semibold whitespace-nowrap">Hold expired</span>'
      }
      switch (status) {
        case 'Reserved':
          return '<span class="inline-flex items-center px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm font-semibold whitespace-nowrap">Reserved</span>'
        case 'Approved':
          return '<span class="inline-flex items-center px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm font-semibold whitespace-nowrap">Approved</span>'
        case 'Accepted':
          return '<span class="inline-flex items-center px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm font-semibold whitespace-nowrap">Accepted</span>'
        case 'Released':
          return '<span class="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm font-semibold whitespace-nowrap">Released</span>'
        default:
          return '<span class="inline-flex items-center px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold whitespace-nowrap">Issued</span>'
      }
    }

    function render() {
      const activeSum = allocations.filter((a) => a.status !== 'Released').reduce((acc, a) => acc + a.qty, 0)
      totalEl.textContent = activeSum + ' L allocated'

      listEl.innerHTML = allocations
        .map((a) => {
          const isExpanded = a.id === expandedId
          const chip = getStatusChip(a.status, a.expired)

          let workPanel = ''
          if (isExpanded) {
            const canApprove = a.status === 'Reserved' && !a.expired
            const canSplit = a.status === 'Reserved' && !a.expired && a.qty > 1
            const canRelease = a.status === 'Reserved' || a.status === 'Approved'

            const newAllocNum = Number(splitQtyInputVal)
            const splitValid =
              !Number.isNaN(newAllocNum) &&
              Number.isInteger(newAllocNum) &&
              newAllocNum > 0 &&
              newAllocNum < a.qty
            const remainder = splitValid ? a.qty - newAllocNum : null

            const splitSection =
              splitOpen && canSplit
                ? '<div class="mt-md p-md rounded-md bg-light-surface border border-light-outline-variant flex flex-col gap-sm">' +
                  '<div class="flex flex-col sm:flex-row sm:items-end gap-md">' +
                  '<div class="flex-1 flex flex-col gap-xs">' +
                  '<label for="split-new-qty" class="font-label text-label-md text-light-on-surface font-semibold">Quantity for the new allocation</label>' +
                  '<input id="split-new-qty" type="number" min="1" max="' +
                  (a.qty - 1) +
                  '" step="1" value="' +
                  splitQtyInputVal +
                  '" inputmode="numeric" class="w-full min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">' +
                  '</div>' +
                  '<button type="button" id="confirm-split-btn" ' +
                  (splitValid ? '' : 'disabled') +
                  ' class="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">Confirm split</button>' +
                  '</div>' +
                  (splitValid
                    ? '<p class="font-body text-body-md text-light-on-surface-variant tabular-nums">Preview: ' +
                      a.qty +
                      ' L becoming ' +
                      remainder +
                      ' L plus ' +
                      newAllocNum +
                      ' L</p>'
                    : '<p role="alert" class="font-label text-label-sm text-critical">Both portions must remain positive (between 1 L and ' +
                      (a.qty - 1) +
                      ' L).</p>') +
                  '</div>'
                : ''

            const acceptedLink =
              a.status === 'Accepted'
                ? '<a href="#dispatch" class="inline-flex items-center gap-xs min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"><span>Go to assignment</span><span class="material-symbols-outlined" style="font-size: 18px;" aria-hidden="true">arrow_forward</span></a>'
                : ''

            workPanel =
              '<div class="pl-md sm:pl-xl pr-md pb-md pt-sm bg-light-surface-ground border-t border-light-outline-variant flex flex-col gap-sm">' +
              '<div class="flex flex-wrap items-center justify-between gap-sm">' +
              '<div class="flex items-center gap-sm flex-wrap">' +
              '<span class="font-label text-label-md text-light-primary font-semibold tabular-nums">' +
              a.id +
              '</span>' +
              '<span class="font-body text-body-md text-light-on-surface-variant">' +
              (a.expired ? 'Hold expired. Refresh or release this allocation.' : a.expiryText) +
              '</span>' +
              '</div>' +
              (a.status === 'Reserved'
                ? '<button type="button" id="toggle-expired-btn" class="font-label text-label-sm text-light-on-surface-variant underline hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">' +
                  (a.expired ? 'Restore active hold' : 'Simulate expired hold') +
                  '</button>'
                : '') +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-sm">' +
              (a.status === 'Reserved'
                ? '<button type="button" data-action="approve" ' +
                  (canApprove ? '' : 'disabled') +
                  ' class="min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">Approve</button>'
                : '') +
              (a.status === 'Reserved'
                ? '<button type="button" data-action="toggle-split" ' +
                  (canSplit ? '' : 'disabled') +
                  ' class="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-ground font-label text-label-md font-semibold disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">Split</button>'
                : '') +
              (canRelease
                ? '<button type="button" data-action="release" class="min-h-2xl px-md rounded-md border border-light-outline-variant bg-light-surface text-critical hover:bg-critical-container font-label text-label-md font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">Release</button>'
                : '') +
              acceptedLink +
              '</div>' +
              splitSection +
              '</div>'
          }

          return (
            '<div>' +
            '<button type="button" data-expand-id="' +
            a.id +
            '" aria-expanded="' +
            isExpanded +
            '" class="w-full text-left pl-md sm:pl-xl pr-md py-md flex items-center justify-between gap-md hover:bg-light-surface-ground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary">' +
            '<div class="flex items-center gap-md flex-wrap min-w-0">' +
            '<span class="font-label text-label-md text-light-on-surface font-semibold tabular-nums">' +
            a.id +
            '</span>' +
            '<span class="font-body text-body-md text-light-on-surface">' +
            a.warehouse +
            '</span>' +
            '<span class="font-label text-label-md text-light-on-surface font-semibold tabular-nums">' +
            a.qty +
            ' L</span>' +
            '</div>' +
            '<div class="flex items-center gap-sm shrink-0">' +
            chip +
            '<span class="material-symbols-outlined text-light-on-surface-variant" style="font-size: 20px;" aria-hidden="true">' +
            (isExpanded ? 'expand_less' : 'expand_more') +
            '</span>' +
            '</div>' +
            '</button>' +
            workPanel +
            '</div>'
          )
        })
        .join('')

      // Bind row expand
      listEl.querySelectorAll('[data-expand-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-expand-id')
          expandedId = expandedId === id ? null : id
          render()
        })
      })

      // Bind split input
      const splitInput = document.getElementById('split-new-qty')
      if (splitInput) {
        splitInput.addEventListener('input', (e) => {
          splitQtyInputVal = e.target.value
          render()
          const refocused = document.getElementById('split-new-qty')
          if (refocused) {
            refocused.focus()
            refocused.setSelectionRange(refocused.value.length, refocused.value.length)
          }
        })
      }

      // Bind action buttons
      const approveBtn = listEl.querySelector('[data-action="approve"]')
      if (approveBtn) {
        approveBtn.addEventListener('click', () => approveAllocation(expandedId))
      }
      const toggleSplitBtn = listEl.querySelector('[data-action="toggle-split"]')
      if (toggleSplitBtn) {
        toggleSplitBtn.addEventListener('click', () => {
          splitOpen = !splitOpen
          render()
        })
      }
      const confirmSplitBtn = document.getElementById('confirm-split-btn')
      if (confirmSplitBtn) {
        confirmSplitBtn.addEventListener('click', () => splitAllocation(expandedId))
      }
      const releaseBtn = listEl.querySelector('[data-action="release"]')
      if (releaseBtn) {
        releaseBtn.addEventListener('click', () => openReleaseModal(expandedId))
      }
      const expiredBtn = document.getElementById('toggle-expired-btn')
      if (expiredBtn) {
        expiredBtn.addEventListener('click', () => {
          const target = allocations.find((a) => a.id === expandedId)
          if (target) {
            target.expired = !target.expired
            render()
          }
        })
      }

      syncMobileSheet()
    }

    function syncMobileSheet() {
      const target = allocations.find((a) => a.id === expandedId) || allocations[0]
      if (!target) return
      sheetRef.textContent = target.id + ' · ' + target.warehouse + ' · ' + target.qty + ' L'
      sheetExpiry.textContent = target.expired ? 'Hold expired' : target.expiryText
      sheetBadge.textContent = target.expired && target.status === 'Reserved' ? 'Hold expired' : target.status

      const canApprove = target.status === 'Reserved' && !target.expired
      sheetApprove.disabled = !canApprove
      sheetSplit.disabled = !canApprove || target.qty <= 1
      sheetRelease.disabled = !(target.status === 'Reserved' || target.status === 'Approved')
    }

    function approveAllocation(id) {
      const a = allocations.find((item) => item.id === id)
      if (!a || a.expired) return
      a.status = 'Approved'
      a.expiryText = 'Provider acceptance follows approval.'
      statusText.textContent =
        a.id + ' (' + a.qty + ' L ' + a.warehouse + ') approved. Provider acceptance follows approval.'
      statusBanner.hidden = false
      render()
    }

    function splitAllocation(id) {
      const a = allocations.find((item) => item.id === id)
      const newQty = Number(splitQtyInputVal)
      if (!a || Number.isNaN(newQty) || newQty <= 0 || newQty >= a.qty) return
      const remainder = a.qty - newQty
      a.qty = remainder
      const newId = 'AL-' + (404 + allocations.length)
      allocations.splice(allocations.indexOf(a) + 1, 0, {
        id: newId,
        warehouse: a.warehouse,
        qty: newQty,
        status: 'Reserved',
        expiryKnown: a.expiryKnown,
        expiryText: a.expiryText,
        expired: false,
      })
      statusText.textContent =
        'Split ' + a.id + ' into ' + remainder + ' L plus ' + newQty + ' L (' + newId + ').'
      statusBanner.hidden = false
      render()
    }

    function openReleaseModal(id) {
      const a = allocations.find((item) => item.id === id)
      if (!a) return
      releaseTargetId = id
      releaseBody.textContent =
        'Releasing ' + a.id + ' returns ' + a.qty + ' L back to ' + a.warehouse + ' stock.'
      releaseConfirmBtn.textContent = 'Release ' + a.qty + ' L'
      releaseModal.hidden = false
      document.getElementById('release-cancel-btn').focus()
    }

    document.getElementById('release-cancel-btn').addEventListener('click', () => {
      releaseModal.hidden = true
    })
    document.getElementById('release-confirm-backdrop').addEventListener('click', () => {
      releaseModal.hidden = true
    })
    releaseConfirmBtn.addEventListener('click', () => {
      const a = allocations.find((item) => item.id === releaseTargetId)
      if (a) {
        a.status = 'Released'
        statusText.textContent = 'Released ' + a.qty + ' L from ' + a.id + ' (' + a.warehouse + ').'
        statusBanner.hidden = false
      }
      releaseModal.hidden = true
      render()
    })

    sheetApprove.addEventListener('click', () => approveAllocation(expandedId || allocations[0].id))
    sheetSplit.addEventListener('click', () => {
      splitOpen = true
      render()
    })
    sheetRelease.addEventListener('click', () => openReleaseModal(expandedId || allocations[0].id))

    document.getElementById('dismiss-status-btn').addEventListener('click', () => {
      statusBanner.hidden = true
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
