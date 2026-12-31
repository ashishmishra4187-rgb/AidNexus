// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const verifyBtn = document.getElementById('verify-btn')
    const rejectBtn = document.getElementById('reject-btn')
    const verifyModal = document.getElementById('verify-modal')
    const rejectSheet = document.getElementById('reject-sheet')
    const activeActions = document.getElementById('active-decision-actions')
    const postVerifyActions = document.getElementById('post-verify-actions')
    const headerStatusPill = document.getElementById('header-status-pill')
    const cardStatusBadge = document.getElementById('card-status-badge')

    verifyBtn.addEventListener('click', () => {
      verifyModal.hidden = false
      document.getElementById('verify-cancel-btn').focus()
    })

    function closeVerifyModal(returnFocus) {
      verifyModal.hidden = true
      if (returnFocus) verifyBtn.focus()
    }

    document.getElementById('verify-cancel-btn').addEventListener('click', () => closeVerifyModal(true))
    document.getElementById('verify-backdrop').addEventListener('click', () => closeVerifyModal(true))

    document.getElementById('verify-confirm-btn').addEventListener('click', () => {
      verifyModal.hidden = true
      activeActions.hidden = true
      postVerifyActions.hidden = false
      headerStatusPill.textContent = 'Verified'
      headerStatusPill.className =
        'px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold'
      cardStatusBadge.textContent = 'Status: Verified'
      cardStatusBadge.className =
        'px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold'
    })

    rejectBtn.addEventListener('click', () => {
      rejectSheet.hidden = false
      document.getElementById('reject-goback-btn').focus()
    })

    function closeRejectSheet(returnFocus) {
      rejectSheet.hidden = true
      if (returnFocus) rejectBtn.focus()
    }

    document.getElementById('reject-goback-btn').addEventListener('click', () => closeRejectSheet(true))
    document.getElementById('reject-backdrop').addEventListener('click', () => closeRejectSheet(true))

    document.getElementById('reject-confirm-btn').addEventListener('click', () => {
      rejectSheet.hidden = true
      headerStatusPill.textContent = 'Rejected'
      cardStatusBadge.textContent = 'Status: Rejected'
      activeActions.innerHTML =
        '<p class="font-body text-body-md text-light-on-surface-variant">R-104 rejected. Returning to queue.</p><a href="#review-queue" class="w-full min-h-2xl px-md rounded-md bg-light-primary text-light-on-primary font-label text-label-md font-semibold inline-flex items-center justify-center">Return to review queue</a>'
    })

    events.listen('keydown', (e) => {
      if (e.key !== 'Escape') return
      if (!verifyModal.hidden) closeVerifyModal(true)
      if (!rejectSheet.hidden) closeRejectSheet(true)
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
  })()
}
