// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const resources = [
      { name: 'Drinking water', unit: 'L', reusable: false, weightGrams: 1000 },
      { name: 'Oral rehydration salts', unit: 'pack', reusable: false, weightGrams: 250 },
      { name: 'Emergency food ration', unit: 'pack', reusable: false, weightGrams: 1200 },
      { name: 'Hygiene kit', unit: 'pack', reusable: false, weightGrams: null },
      { name: 'Water jerrycan (20 L)', unit: 'item', reusable: true, weightGrams: 850 },
      { name: 'Tarpaulin sheet', unit: 'item', reusable: true, weightGrams: 2400 },
      { name: 'Solar lantern', unit: 'item', reusable: true, weightGrams: null },
    ]

    const consumablesTbody = document.getElementById('consumables-tbody')
    const reusableTbody = document.getElementById('reusable-tbody')
    const consumablesCount = document.getElementById('consumables-count')
    const reusableCount = document.getElementById('reusable-count')

    const nameInput = document.getElementById('resource-name')
    const unitInput = document.getElementById('resource-unit')
    const weightInput = document.getElementById('resource-weight')
    const reusableSwitch = document.getElementById('resource-reusable')
    const reusableThumb = document.getElementById('reusable-thumb')

    const similarNotice = document.getElementById('similar-name-notice')
    const similarText = document.getElementById('similar-name-text')
    const weightHint = document.getElementById('weight-conversion-hint')

    const errorSummary = document.getElementById('form-error-summary')
    const nameError = document.getElementById('name-error')
    const unitError = document.getElementById('unit-error')
    const weightError = document.getElementById('weight-error')

    const confirmModal = document.getElementById('confirm-unit-modal')
    const confirmBody = document.getElementById('confirm-unit-body')
    const confirmName = document.getElementById('confirm-summary-name')
    const confirmUnit = document.getElementById('confirm-summary-unit')
    const confirmWeight = document.getElementById('confirm-summary-weight')

    const successBanner = document.getElementById('save-success-banner')
    const successText = document.getElementById('save-success-text')

    let isReusable = false

    function formatWeight(grams) {
      if (grams === null || grams === undefined || grams <= 0) return ''
      const kg = grams / 1000
      const kgStr = Number.isInteger(kg) ? String(kg) : kg.toFixed(2).replace(/\.?0+$/, '')
      return grams.toLocaleString('en-US') + ' g<span class="hidden sm:inline"> (' + kgStr + ' kg)</span>'
    }

    function renderTables() {
      const consumables = resources.filter((r) => !r.reusable)
      const reusable = resources.filter((r) => r.reusable)

      consumablesCount.textContent = consumables.length + (consumables.length === 1 ? ' item' : ' items')
      reusableCount.textContent = reusable.length + (reusable.length === 1 ? ' item' : ' items')

      function buildRows(list) {
        return list
          .map((item) => {
            const flagHtml = item.reusable
              ? '<span class="inline-flex items-center px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">Reusable</span>'
              : '<span class="inline-flex items-center px-sm py-xs rounded-full bg-light-surface-muted text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">Consumable</span>'

            const weightCell = item.weightGrams
              ? '<span class="font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">' +
                formatWeight(item.weightGrams) +
                '</span>'
              : '<span class="font-body text-body-md text-light-on-surface-variant" aria-label="Weight not recorded">—</span>'

            return (
              '<tr class="hover:bg-light-surface-ground transition-colors">' +
              '<td class="py-sm px-sm sm:px-md font-label text-label-md text-light-on-surface font-semibold">' +
              item.name +
              '</td>' +
              '<td class="py-sm px-sm sm:px-md font-body text-body-md text-light-on-surface">' +
              item.unit +
              '</td>' +
              '<td class="py-sm px-sm sm:px-md">' +
              flagHtml +
              '</td>' +
              '<td class="py-sm px-sm sm:px-md text-right">' +
              weightCell +
              '</td>' +
              '</tr>'
            )
          })
          .join('')
      }

      consumablesTbody.innerHTML = buildRows(consumables)
      reusableTbody.innerHTML = buildRows(reusable)
    }

    function updateSimilarCheck() {
      const query = nameInput.value.trim().toLowerCase()
      if (!query) {
        similarNotice.hidden = true
        return
      }
      const match = resources.find((r) => {
        const existing = r.name.toLowerCase()
        return existing === query || existing.includes(query) || query.includes(existing)
      })
      if (match) {
        similarText.textContent =
          '"' + match.name + '" is already in the catalog. Check existing entries before adding another.'
        similarNotice.hidden = false
      } else {
        similarNotice.hidden = true
      }
    }

    function updateWeightConversion() {
      const val = Number(weightInput.value)
      if (!weightInput.value || Number.isNaN(val) || val <= 0) {
        weightHint.textContent = 'Enter grams per unit to preview the 60-unit load weight.'
        return
      }
      const perUnitKg = val / 1000
      const sixtyUnitsKg = (val * 60) / 1000
      const perUnitStr = Number.isInteger(perUnitKg)
        ? String(perUnitKg)
        : perUnitKg.toFixed(2).replace(/\.?0+$/, '')
      const sixtyStr = Number.isInteger(sixtyUnitsKg)
        ? String(sixtyUnitsKg)
        : sixtyUnitsKg.toFixed(1).replace(/\.0$/, '')
      weightHint.textContent =
        val.toLocaleString('en-US') +
        ' g = ' +
        perUnitStr +
        ' kg per unit · 60 units weigh ' +
        sixtyStr +
        ' kg'
    }

    function setReusable(next) {
      isReusable = next
      reusableSwitch.setAttribute('aria-checked', String(next))
      if (next) {
        reusableSwitch.classList.remove('bg-light-surface-muted')
        reusableSwitch.classList.add('bg-light-primary')
        reusableThumb.classList.remove('translate-x-1', 'bg-light-on-surface-variant')
        reusableThumb.classList.add('translate-x-6', 'bg-light-on-primary')
      } else {
        reusableSwitch.classList.add('bg-light-surface-muted')
        reusableSwitch.classList.remove('bg-light-primary')
        reusableThumb.classList.add('translate-x-1', 'bg-light-on-surface-variant')
        reusableThumb.classList.remove('translate-x-6', 'bg-light-on-primary')
      }
    }

    function clearValidation() {
      errorSummary.hidden = true
      nameError.hidden = true
      unitError.hidden = true
      weightError.hidden = true
    }

    nameInput.addEventListener('input', () => {
      updateSimilarCheck()
      if (nameInput.value.trim()) nameError.hidden = true
    })

    unitInput.addEventListener('input', () => {
      if (unitInput.value.trim()) unitError.hidden = true
    })

    weightInput.addEventListener('input', () => {
      updateWeightConversion()
      if (Number(weightInput.value) > 0) weightError.hidden = true
    })

    reusableSwitch.addEventListener('click', () => setReusable(!isReusable))

    document.getElementById('clear-form-btn').addEventListener('click', () => {
      nameInput.value = ''
      unitInput.value = ''
      weightInput.value = ''
      setReusable(false)
      clearValidation()
      updateSimilarCheck()
      updateWeightConversion()
      nameInput.focus()
    })

    document.getElementById('create-resource-form').addEventListener('submit', (e) => {
      e.preventDefault()
      clearValidation()

      const nameVal = nameInput.value.trim()
      const unitVal = unitInput.value.trim()
      const weightVal = Number(weightInput.value)

      let hasError = false
      if (!nameVal) {
        nameError.hidden = false
        hasError = true
      }
      if (!unitVal) {
        unitError.hidden = false
        hasError = true
      }
      if (!weightInput.value || Number.isNaN(weightVal) || weightVal <= 0) {
        weightError.hidden = false
        hasError = true
      }

      if (hasError) {
        errorSummary.hidden = false
        return
      }

      const sixtyKg = (weightVal * 60) / 1000
      const sixtyStr = Number.isInteger(sixtyKg) ? String(sixtyKg) : sixtyKg.toFixed(1).replace(/\.0$/, '')

      confirmName.textContent = nameVal
      confirmUnit.textContent = unitVal
      confirmWeight.textContent = sixtyStr + ' kg'
      confirmBody.textContent =
        'People will request ' +
        nameVal +
        ' in ' +
        unitVal +
        ' (' +
        weightVal.toLocaleString('en-US') +
        ' g per unit).'
      confirmModal.hidden = false
      document.getElementById('confirm-unit-cancel').focus()
    })

    document.getElementById('confirm-unit-cancel').addEventListener('click', () => {
      confirmModal.hidden = true
      unitInput.focus()
    })

    document.getElementById('confirm-unit-backdrop').addEventListener('click', () => {
      confirmModal.hidden = true
    })

    document.getElementById('confirm-unit-save').addEventListener('click', () => {
      const nameVal = nameInput.value.trim()
      const unitVal = unitInput.value.trim()
      const weightVal = Number(weightInput.value)

      resources.unshift({
        name: nameVal,
        unit: unitVal,
        reusable: isReusable,
        weightGrams: weightVal,
      })
      renderTables()
      confirmModal.hidden = true
      successText.textContent = nameVal + ' (' + unitVal + ') added to the catalog.'
      successBanner.hidden = false
    })

    document.getElementById('dismiss-success-btn').addEventListener('click', () => {
      successBanner.hidden = true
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

    renderTables()
    updateSimilarCheck()
    updateWeightConversion()
  })()
}
