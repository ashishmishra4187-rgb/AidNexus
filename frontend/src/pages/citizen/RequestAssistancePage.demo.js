import { useRequestDraft } from '../../hooks/useRequestDraft'
// Local Stitch interactions. No API calls.
export function setup(events) {
  ;(function () {
    var searchInput = document.getElementById('resource-search')
    var toggleBtn = document.getElementById('toggle-resource-list')
    var listbox = document.getElementById('resource-listbox')
    var unitInput = document.getElementById('resource-unit')
    var unitSuffix = document.getElementById('quantity-unit-suffix')
    var stickyName = document.getElementById('sticky-resource-name')
    var stickyUnit = document.getElementById('sticky-resource-unit')
    var qtyInput = document.getElementById('quantity-input')
    var qtyError = document.getElementById('quantity-error')
    var peopleInput = document.getElementById('people-input')
    var peopleError = document.getElementById('people-error')
    var resourceError = document.getElementById('resource-error')
    var notesInput = document.getElementById('notes-input')
    var notesCounter = document.getElementById('notes-counter')
    var form = document.getElementById('request-step1-form')
    var singularUnit = 'litre'
    var selectedResource = 'Drinking water'

    function openList() {
      listbox.hidden = false
      searchInput.setAttribute('aria-expanded', 'true')
    }

    function closeList() {
      listbox.hidden = true
      searchInput.setAttribute('aria-expanded', 'false')
    }

    toggleBtn.addEventListener('click', function () {
      if (listbox.hidden) openList()
      else closeList()
    })

    searchInput.addEventListener('focus', openList)

    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim().toLowerCase()
      var options = listbox.querySelectorAll('[role="option"]')
      options.forEach(function (opt) {
        var name = opt.getAttribute('data-resource').toLowerCase()
        opt.parentElement.hidden = q.length > 0 && name.indexOf(q) === -1
      })
      openList()
    })

    listbox.querySelectorAll('[role="option"]').forEach(function (opt) {
      opt.addEventListener('click', function () {
        selectedResource = opt.getAttribute('data-resource')
        var unit = opt.getAttribute('data-unit')
        singularUnit = opt.getAttribute('data-singular')

        searchInput.value = selectedResource
        unitInput.value = unit
        unitSuffix.textContent = unit
        stickyName.textContent = selectedResource
        stickyUnit.textContent = 'Measured in ' + unit
        resourceError.hidden = true

        listbox.querySelectorAll('[role="option"]').forEach(function (item) {
          item.setAttribute('aria-selected', item === opt ? 'true' : 'false')
        })
        closeList()
        validatePositiveWhole(qtyInput, qtyError, 'Enter at least 1 ' + singularUnit)
      })
    })

    function validatePositiveWhole(input, errorEl, msg) {
      var raw = input.value.trim()
      var valid = /^[1-9][0-9]*$/.test(raw)
      if (!valid) {
        errorEl.textContent = msg
        errorEl.hidden = false
        input.setAttribute('aria-invalid', 'true')
      } else {
        errorEl.hidden = true
        input.removeAttribute('aria-invalid')
      }
      return valid
    }

    qtyInput.addEventListener('input', function () {
      validatePositiveWhole(qtyInput, qtyError, 'Enter at least 1 ' + singularUnit)
    })

    peopleInput.addEventListener('input', function () {
      validatePositiveWhole(peopleInput, peopleError, 'Enter at least 1 person')
    })

    notesInput.addEventListener('input', function () {
      var len = notesInput.value.length
      notesCounter.textContent = len.toLocaleString('en-IN') + ' / 2,000'
    })

    const draft = useRequestDraft.getState()
    const option = Array.from(listbox.querySelectorAll('[role="option"]')).find(
      (item) => item.dataset.resource === draft.resource,
    )
    option?.click()
    qtyInput.value = draft.quantity
    peopleInput.value = draft.people
    form.elements.urgency.value = draft.urgency
    notesInput.value = draft.notes
    notesInput.dispatchEvent(new Event('input'))

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var hasResource =
        selectedResource && searchInput.value.trim().toLowerCase() === selectedResource.toLowerCase()
      resourceError.hidden = !!hasResource
      var qtyOk = validatePositiveWhole(qtyInput, qtyError, 'Enter at least 1 ' + singularUnit)
      var peopleOk = validatePositiveWhole(peopleInput, peopleError, 'Enter at least 1 person')
      if (!hasResource) {
        searchInput.focus()
        return
      }
      if (!qtyOk) {
        qtyInput.focus()
        return
      }
      if (!peopleOk) {
        peopleInput.focus()
        return
      }
      useRequestDraft.setState({
        resource: selectedResource,
        unit: unitInput.value,
        quantity: qtyInput.value,
        people: peopleInput.value,
        urgency: form.elements.urgency.value,
        notes: notesInput.value,
      })
      events.navigate('/choose-location')
    })
  })()
}
