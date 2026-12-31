// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const roleDefinitions = {
      Citizen: 'Submits assistance requests and confirms deliveries.',
      Provider: 'Manages relief stock and warehouse inventory.',
      Volunteer: 'Updates assigned deliveries in the field.',
      Admin:
        'Full workspace access: verifies organizations, grants user roles, and overrides request states.',
    }

    const accounts = [
      { email: 'field.team@example.org', roles: ['Citizen'], emailAlerts: true, sms: '+91 98100 42110' },
      {
        email: 'meera.nair@delhirelief.org',
        roles: ['Citizen', 'Provider'],
        emailAlerts: true,
        sms: '+91 98111 30492',
      },
      {
        email: 'a.sharma@aidnexus.org',
        roles: ['Citizen', 'Admin'],
        emailAlerts: true,
        sms: '+91 98200 77814',
      },
      { email: 'ravi.kumar@volunteer.org', roles: ['Citizen', 'Volunteer'], emailAlerts: false, sms: '' },
    ]

    let selectedEmail = 'field.team@example.org'
    let pendingGrantRole = null

    const searchInput = document.getElementById('account-search')
    const accountsList = document.getElementById('accounts-list')
    const existingChips = document.getElementById('existing-roles-chips')
    const availableList = document.getElementById('available-grants-list')
    const adminWarning = document.getElementById('admin-privilege-warning')
    const adminWarningText = document.getElementById('admin-warning-text')
    const grantBtn = document.getElementById('grant-role-btn')
    const grantStatusNote = document.getElementById('grant-status-note')
    const grantModal = document.getElementById('grant-confirm-modal')

    function maskPhone(val) {
      const clean = val.trim()
      if (!clean) return 'No SMS number configured'
      if (clean.length <= 4) return clean
      return clean.slice(0, 3) + ' ••••• •' + clean.slice(-4)
    }

    function renderAccounts() {
      const q = searchInput.value.trim().toLowerCase()
      const filtered = accounts.filter((a) => a.email.toLowerCase().includes(q))
      accountsList.innerHTML = filtered
        .map((a) => {
          const isSel = a.email === selectedEmail
          const chips = a.roles
            .map(
              (r) =>
                '<span class="px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">' +
                r +
                '</span>',
            )
            .join('')
          return (
            '<button type="button" role="option" aria-selected="' +
            (isSel ? 'true' : 'false') +
            '" data-email="' +
            a.email +
            '" class="account-row w-full text-left px-md py-md min-h-2xl flex flex-col gap-xs transition-colors ' +
            (isSel ? 'bg-light-primary-container/50' : 'bg-light-surface hover:bg-light-surface-ground') +
            ' focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary">' +
            '<span class="font-label text-label-md text-light-on-surface font-semibold break-all">' +
            a.email +
            '</span>' +
            '<div class="flex flex-wrap gap-xs">' +
            chips +
            '</div>' +
            '</button>'
          )
        })
        .join('')

      document.querySelectorAll('.account-row').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedEmail = btn.dataset.email
          pendingGrantRole = null
          renderAccounts()
          renderDetail()
        })
      })
    }

    function renderDetail() {
      const acc = accounts.find((a) => a.email === selectedEmail) || accounts[0]
      document.getElementById('detail-email').textContent = acc.email
      document.getElementById('alert-email-target').textContent = acc.email
      document.getElementById('alert-email-enabled').checked = acc.emailAlerts
      document.getElementById('alert-sms-input').value = acc.sms
      document.getElementById('sms-masked-preview').textContent = 'Masked preview: ' + maskPhone(acc.sms)
      document.getElementById('invalid-phone-error').hidden = true
      document.getElementById('alert-saved-msg').hidden = true

      existingChips.innerHTML = acc.roles
        .map(
          (r) =>
            '<span class="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm font-semibold">' +
            '<span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">check_circle</span>' +
            '<span>' +
            r +
            '</span>' +
            '</span>',
        )
        .join('')

      const allRoles = ['Citizen', 'Provider', 'Volunteer', 'Admin']
      const available = allRoles.filter((r) => !acc.roles.includes(r))

      if (available.length === 0) {
        availableList.innerHTML =
          '<p class="font-body text-body-md text-light-on-surface-variant">All roles are already granted on this account.</p>'
      } else {
        availableList.innerHTML = available
          .map((r) => {
            const isPicked = pendingGrantRole === r
            return (
              '<button type="button" role="radio" aria-checked="' +
              (isPicked ? 'true' : 'false') +
              '" data-grant-role="' +
              r +
              '" class="grant-option w-full text-left p-md min-h-2xl rounded-md border ' +
              (isPicked
                ? 'border-light-primary bg-light-primary-container/40'
                : 'border-light-outline-variant bg-light-surface hover:bg-light-surface-ground') +
              ' flex items-start justify-between gap-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">' +
              '<div>' +
              '<p class="font-label text-label-md text-light-on-surface font-semibold">' +
              r +
              '</p>' +
              '<p class="mt-xs font-body text-body-md text-light-on-surface-variant">' +
              roleDefinitions[r] +
              '</p>' +
              '</div>' +
              '<span class="shrink-0 font-label text-label-sm ' +
              (isPicked ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant') +
              '">' +
              (isPicked ? 'Selected' : 'Select') +
              '</span>' +
              '</button>'
            )
          })
          .join('')

        document.querySelectorAll('.grant-option').forEach((btn) => {
          btn.addEventListener('click', () => {
            pendingGrantRole = btn.dataset.grantRole
            renderDetail()
          })
        })
      }

      if (pendingGrantRole === 'Admin') {
        adminWarningText.textContent =
          'Granting Admin gives ' +
          acc.email +
          ' full workspace access, including organization verification, user role grants, and request overrides.'
        adminWarning.hidden = false
      } else {
        adminWarning.hidden = true
      }

      grantBtn.disabled = !pendingGrantRole
      grantStatusNote.textContent = pendingGrantRole
        ? 'Ready to grant ' + pendingGrantRole + ' to ' + acc.email + '.'
        : 'Select a role above to continue.'
    }

    searchInput.addEventListener('input', renderAccounts)

    grantBtn.addEventListener('click', () => {
      if (!pendingGrantRole) return
      document.getElementById('grant-confirm-body').textContent =
        'Grant ' + pendingGrantRole + ' to ' + selectedEmail + '? This takes effect immediately.'
      grantModal.hidden = false
      document.getElementById('grant-cancel-btn').focus()
    })

    document.getElementById('grant-cancel-btn').addEventListener('click', () => {
      grantModal.hidden = true
      grantBtn.focus()
    })

    document.getElementById('grant-confirm-submit').addEventListener('click', () => {
      const acc = accounts.find((a) => a.email === selectedEmail)
      if (acc && pendingGrantRole && !acc.roles.includes(pendingGrantRole)) {
        acc.roles.push(pendingGrantRole)
      }
      pendingGrantRole = null
      grantModal.hidden = true
      renderAccounts()
      renderDetail()
    })

    // Independent Alert Form
    const smsInput = document.getElementById('alert-sms-input')
    smsInput.addEventListener('input', () => {
      document.getElementById('sms-masked-preview').textContent =
        'Masked preview: ' + maskPhone(smsInput.value)
      document.getElementById('invalid-phone-error').hidden = true
      document.getElementById('alert-saved-msg').hidden = true
    })

    document.getElementById('alerts-form').addEventListener('submit', (e) => {
      e.preventDefault()
      const val = smsInput.value.trim()
      const valid = val === '' || /^\+[1-9]\d{6,14}$/.test(val.replace(/[\s-]/g, ''))
      if (!valid) {
        document.getElementById('invalid-phone-error').hidden = false
        document.getElementById('alert-saved-msg').hidden = true
        return
      }
      const acc = accounts.find((a) => a.email === selectedEmail)
      if (acc) {
        acc.emailAlerts = document.getElementById('alert-email-enabled').checked
        acc.sms = val
      }
      document.getElementById('invalid-phone-error').hidden = true
      document.getElementById('alert-saved-msg').hidden = false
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

    renderAccounts()
    renderDetail()
  })()
}
