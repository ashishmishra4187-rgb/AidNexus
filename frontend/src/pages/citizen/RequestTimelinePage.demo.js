// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    var confirmBtn = document.getElementById('confirm-shipment-1-btn')
    var badgeText = document.getElementById('shipment-1-badge-text')
    var confirmDot = document.getElementById('shipment-1-confirm-dot')
    var confirmLabel = document.getElementById('shipment-1-confirm-label')
    var confirmTime = document.getElementById('shipment-1-confirm-time')
    var card1 = document.getElementById('shipment-1-card')

    var openCancelBtn = document.getElementById('open-cancel-confirm-btn')
    var cancelDialog = document.getElementById('cancel-confirm-dialog')
    var keepBtn = document.getElementById('keep-request-btn')
    var confirmCancelBtn = document.getElementById('confirm-cancel-btn')
    var activeFlow = document.getElementById('timeline-active-flow')
    var cancelledPanel = document.getElementById('variant-cancelled')

    confirmBtn.addEventListener('click', function () {
      badgeText.textContent = 'Confirmed'
      confirmDot.className = 'w-2.5 h-2.5 rounded-full bg-light-primary shrink-0'
      confirmLabel.className = 'text-light-on-surface'
      confirmTime.textContent = '14:22 IST'
      confirmBtn.hidden = true
      card1.className =
        'bg-light-surface border border-light-outline-variant rounded-md p-md sm:p-lg flex flex-col gap-md'
    })

    openCancelBtn.addEventListener('click', function () {
      cancelDialog.hidden = false
    })

    keepBtn.addEventListener('click', function () {
      cancelDialog.hidden = true
    })

    confirmCancelBtn.addEventListener('click', function () {
      cancelDialog.hidden = true
      activeFlow.hidden = true
      cancelledPanel.hidden = false
    })
  })()
}
