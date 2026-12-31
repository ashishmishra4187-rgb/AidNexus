// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    const orgs = [
      {
        id: 'ORG-8F2A',
        fullId: 'ORG-8F2A-4491-9C0E',
        name: 'Delhi Relief Collective',
        ownerRef: 'USR-418',
        ownerName: 'Meera Nair',
        status: 'Awaiting verification',
      },
      {
        id: 'ORG-3C9B',
        fullId: 'ORG-3C9B-1120-7A4D',
        name: 'Delhi Relief Trust',
        ownerRef: 'USR-509',
        ownerName: 'Rohan Kapoor',
        status: 'Awaiting verification',
      },
      {
        id: 'ORG-7D14',
        fullId: 'ORG-7D14-8832-5E11',
        name: 'Yamuna Aid Collective',
        ownerRef: 'USR-612',
        ownerName: 'Ananya Verma',
        status: 'Awaiting verification',
      },
      {
        id: 'ORG-2A07',
        fullId: 'ORG-2A07-3319-4B8F',
        name: 'East Delhi Water Network',
        ownerRef: 'USR-204',
        ownerName: 'Vikram Singh',
        status: 'Verified',
      },
    ]

    let selectedOrgId = 'ORG-8F2A'
    const listContainer = document.getElementById('org-list-container')
    const listSection = document.getElementById('org-list-section')
    const pageHeader = document.getElementById('org-page-header')
    const drawer = document.getElementById('org-detail-drawer')
    const verifyModal = document.getElementById('verify-confirm-modal')

    function discardTemporaryTicks() {
      document.querySelectorAll('.temp-check').forEach((cb) => {
        cb.checked = false
      })
    }

    function renderList() {
      listContainer.innerHTML = orgs
        .map((org) => {
          const isSel = org.id === selectedOrgId
          const isVerified = org.status === 'Verified'
          const badgeClass = isVerified
            ? 'bg-success-container text-on-success-container'
            : 'bg-medium-container text-on-medium-container'
          return (
            '<button type="button" role="option" aria-selected="' +
            (isSel ? 'true' : 'false') +
            '" data-org-id="' +
            org.id +
            '" class="org-row w-full text-left px-md py-md min-h-2xl flex items-start sm:items-center justify-between gap-sm transition-colors ' +
            (isSel ? 'bg-light-primary-container/50' : 'bg-light-surface hover:bg-light-surface-ground') +
            ' focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary">' +
            '<div class="min-w-0">' +
            '<p class="font-label text-label-md text-light-on-surface font-semibold">' +
            org.name +
            '</p>' +
            '<p class="mt-xs font-body text-body-md text-light-on-surface-variant tabular-nums">Owner: ' +
            org.ownerRef +
            ' · Ref: ' +
            org.id +
            '</p>' +
            '</div>' +
            '<span class="shrink-0 px-sm py-xs rounded-full font-label text-label-sm font-semibold ' +
            badgeClass +
            '">' +
            org.status +
            '</span>' +
            '</button>'
          )
        })
        .join('')

      const pendingCount = orgs.filter((o) => o.status !== 'Verified').length
      document.getElementById('nav-pending-count').textContent = String(pendingCount)

      document.querySelectorAll('.org-row').forEach((btn) => {
        btn.addEventListener('click', () => {
          discardTemporaryTicks()
          selectedOrgId = btn.dataset.orgId
          openDetailFor(selectedOrgId, true)
          renderList()
        })
      })
    }

    function openDetailFor(id, isUserTap) {
      const org = orgs.find((o) => o.id === id)
      if (!org) return

      document.getElementById('drawer-org-name').textContent = org.name
      document.getElementById('drawer-short-ref').textContent = org.id
      document.getElementById('drawer-owner-ref').textContent = org.ownerRef + ' · ' + org.ownerName
      document.getElementById('drawer-full-id').textContent = org.fullId
      document.getElementById('copy-id-label').textContent = 'Copy ID'

      const badge = document.getElementById('drawer-status-badge')

      const footer = document.getElementById('drawer-action-footer')

      if (org.status === 'Verified') {
        badge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm font-semibold'
        badge.textContent = 'Verified'
        footer.hidden = true
      } else {
        badge.className =
          'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-medium-container text-on-medium-container font-label text-label-sm font-semibold'
        badge.textContent = 'Awaiting verification'
        footer.hidden = false
      }

      if (isUserTap || window.innerWidth >= 1024) {
        drawer.classList.remove('hidden')
        drawer.classList.add('flex')
      }

      if (isUserTap && window.innerWidth < 1024) {
        listSection.classList.add('hidden')
        pageHeader.classList.add('hidden')
      }
    }

    document.getElementById('close-drawer-btn').addEventListener('click', () => {
      discardTemporaryTicks()
      drawer.classList.add('hidden')
      drawer.classList.remove('flex')
    })

    document.getElementById('mobile-back-to-list').addEventListener('click', () => {
      discardTemporaryTicks()
      drawer.classList.add('hidden')
      drawer.classList.remove('flex')
      listSection.classList.remove('hidden')
      pageHeader.classList.remove('hidden')
    })

    document.getElementById('copy-id-btn').addEventListener('click', () => {
      const org = orgs.find((o) => o.id === selectedOrgId)
      if (org && navigator.clipboard) {
        navigator.clipboard.writeText(org.fullId).catch(() => {})
      }
      const lbl = document.getElementById('copy-id-label')
      lbl.textContent = 'Copied'
      events.setTimeout(() => {
        lbl.textContent = 'Copy ID'
      }, 1800)
    })

    document.getElementById('verify-org-btn').addEventListener('click', () => {
      const org = orgs.find((o) => o.id === selectedOrgId)
      if (!org) return
      document.getElementById('verify-confirm-title').textContent = 'Verify ' + org.name + '?'
      document.getElementById('verify-confirm-body').textContent =
        'Confirming marks ' +
        org.name +
        ' (' +
        org.id +
        ') as Verified and allows its team to accept allocations.'
      verifyModal.hidden = false
      document.getElementById('verify-cancel-btn').focus()
    })

    document.getElementById('verify-cancel-btn').addEventListener('click', () => {
      verifyModal.hidden = true
      document.getElementById('verify-org-btn').focus()
    })

    document.getElementById('verify-confirm-backdrop')?.addEventListener('click', () => {
      verifyModal.hidden = true
    })

    document.getElementById('verify-submit-btn').addEventListener('click', () => {
      const org = orgs.find((o) => o.id === selectedOrgId)
      if (org) {
        org.status = 'Verified'
      }
      verifyModal.hidden = true
      openDetailFor(selectedOrgId, false)
      renderList()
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

    renderList()
    openDetailFor(selectedOrgId, false)
  })()
}
