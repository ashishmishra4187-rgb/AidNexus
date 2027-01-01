// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var mobileNavToggle = document.getElementById('mobile-nav-toggle')
    var mobileNav = document.getElementById('mobile-workspace-nav')
    var orgFilter = document.getElementById('fleet-org-filter')
    var addVehicleBtn = document.getElementById('add-vehicle-btn')
    var addFirstVehicleBtn = document.getElementById('add-first-vehicle-btn')
    var drawer = document.getElementById('vehicle-drawer')
    var closeDrawerBtn = document.getElementById('close-vehicle-drawer-btn')
    var form = document.getElementById('add-vehicle-form')

    var orgSelect = document.getElementById('drawer-org-select')
    var orgError = document.getElementById('drawer-org-error')
    var regInput = document.getElementById('drawer-reg-input')
    var regCharCount = document.getElementById('reg-char-count')
    var regError = document.getElementById('drawer-reg-error')
    var capInput = document.getElementById('drawer-cap-input')
    var capError = document.getElementById('drawer-cap-error')
    var summaryReg = document.getElementById('drawer-summary-reg')
    var summaryMeta = document.getElementById('drawer-summary-meta')

    var desktopBody = document.getElementById('desktop-fleet-body')
    var mobileList = document.getElementById('mobile-fleet-list')

    mobileNavToggle.addEventListener('click', function () {
      var expanded = mobileNavToggle.getAttribute('aria-expanded') === 'true'
      mobileNavToggle.setAttribute('aria-expanded', String(!expanded))
      mobileNav.hidden = expanded
    })

    orgFilter.addEventListener('change', function () {
      var val = orgFilter.value
      document.querySelectorAll('.fleet-row, .mobile-fleet-card').forEach(function (el) {
        el.hidden = !(val === 'all' || el.getAttribute('data-org') === val)
      })
    })

    function openDrawer() {
      drawer.hidden = false
      regInput.focus()
    }

    addVehicleBtn.addEventListener('click', openDrawer)
    if (addFirstVehicleBtn) addFirstVehicleBtn.addEventListener('click', openDrawer)

    closeDrawerBtn.addEventListener('click', function () {
      drawer.hidden = true
      addVehicleBtn.focus()
    })

    function updateSummary() {
      var rem = 40 - regInput.value.length
      regCharCount.textContent = rem + ' left'
      summaryReg.textContent = regInput.value.trim() || '—'
      var orgName = orgSelect.options[orgSelect.selectedIndex].text
      var cap = capInput.value.trim() || '—'
      summaryMeta.textContent = orgName + ' · ' + cap + ' kg'
    }

    orgSelect.addEventListener('change', updateSummary)
    regInput.addEventListener('input', updateSummary)
    capInput.addEventListener('input', updateSummary)

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var valid = true

      if (orgSelect.value === 'unavailable-org') {
        orgError.hidden = false
        valid = false
      } else {
        orgError.hidden = true
      }

      var reg = regInput.value.trim()
      if (!reg) {
        regError.hidden = false
        valid = false
      } else {
        regError.hidden = true
      }

      var cap = Number(capInput.value)
      if (!Number.isInteger(cap) || cap < 1) {
        capError.hidden = false
        valid = false
      } else {
        capError.hidden = true
      }

      if (!valid) return

      var orgKey = orgSelect.value
      var orgName = orgSelect.options[orgSelect.selectedIndex].text

      var newTr = document.createElement('tr')
      newTr.className = 'fleet-row bg-light-primary-container ring-2 ring-light-primary transition-colors'
      newTr.setAttribute('data-org', orgKey)
      newTr.innerHTML =
        '<td class="px-lg py-md font-headline text-title-lg text-light-on-surface tracking-wider break-words max-w-xs">' +
        '</td>' +
        '<td class="px-md py-md font-body text-body-md text-light-on-surface">' +
        '</td>' +
        '<td class="px-md py-md text-right font-headline text-title-lg text-light-on-surface tabular-nums">' +
        ' kg</td>' +
        '<td class="px-lg py-md text-right"></td>'
      newTr.cells[0].textContent = reg
      newTr.cells[1].textContent = orgName
      newTr.cells[2].textContent = cap.toLocaleString() + ' kg'
      desktopBody.appendChild(newTr)

      var newCard = document.createElement('div')
      newCard.className =
        'mobile-fleet-card bg-light-surface border-2 border-light-primary rounded-md p-md flex items-center justify-between gap-md'
      newCard.setAttribute('data-org', orgKey)
      newCard.innerHTML =
        '<div class="flex flex-col gap-xs min-w-0">' +
        '<span class="font-headline text-title-lg text-light-on-surface tracking-wider break-words">' +
        '</span>' +
        '<span class="font-body text-body-md text-light-on-surface-variant">' +
        '</span>' +
        '</div>' +
        '<span class="font-headline text-display-lg-mobile font-bold text-light-on-surface tabular-nums shrink-0">' +
        ' kg</span>'
      var values = newCard.querySelectorAll('span')
      values[0].textContent = reg
      values[1].textContent = orgName
      values[2].textContent = cap.toLocaleString() + ' kg'
      mobileList.appendChild(newCard)

      drawer.hidden = true
      form.reset()
      updateSummary()

      newTr.scrollIntoView({ behavior: 'smooth', block: 'center' })
      events.setTimeout(function () {
        newTr.classList.remove('bg-light-primary-container', 'ring-2', 'ring-light-primary')
      }, 2500)
    })
  })()
}
