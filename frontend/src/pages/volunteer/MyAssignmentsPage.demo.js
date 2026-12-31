// Local Stitch interactions. No API calls.
export function setup() {
  ;(function () {
    const taskData = {
      'D-61': {
        id: 'D-61',
        status: 'Assigned',
        cargo: '60 L drinking water',
        pickup: 'Pickup: East Depot · Bay 2',
        destination: 'Destination: Yamuna Vihar · Sector 4',
        vehicle: 'DL-01-REL-442',
        offline: 'Not saved locally',
      },
      'D-64': {
        id: 'D-64',
        status: 'Assigned',
        cargo: '40 blankets',
        pickup: 'Pickup: North Warehouse · Gate 1',
        destination: 'Destination: Wazirabad Camp',
        vehicle: 'UP-14-VAN-09',
        offline: 'Not saved locally',
      },
      'D-59': {
        id: 'D-59',
        status: 'On the road',
        cargo: '30 hygiene kits',
        pickup: 'Pickup: South Hub · Okhla',
        destination: 'Destination: River School',
        vehicle: 'DEMO-07',
        offline: 'Saved at 12:15 IST (older copy)',
      },
    }

    const saveD61Btn = document.getElementById('save-d61-btn')
    const d61SavedStatus = document.getElementById('d61-saved-status')
    const d61SavedText = document.getElementById('d61-saved-text')
    const updateD59Btn = document.getElementById('update-d59-btn')
    const d59SavedText = document.getElementById('d59-saved-text')
    const headerOnline = document.getElementById('header-online-badge')
    const headerOffline = document.getElementById('header-offline-badge')

    const detailId = document.getElementById('desktop-detail-id')
    const detailStatus = document.getElementById('desktop-detail-status')
    const detailCargo = document.getElementById('desktop-detail-cargo')
    const detailPickup = document.getElementById('desktop-detail-pickup')
    const detailDestination = document.getElementById('desktop-detail-destination')
    const detailVehicle = document.getElementById('desktop-detail-vehicle')
    const detailOffline = document.getElementById('desktop-detail-offline')

    function updateDesktopDetail(taskId) {
      const item = taskData[taskId]
      if (!item) return
      detailId.textContent = item.id
      detailStatus.textContent = item.status
      detailCargo.textContent = item.cargo
      detailPickup.textContent = item.pickup
      detailDestination.textContent = item.destination
      detailVehicle.textContent = item.vehicle
      detailOffline.textContent = item.offline
    }

    if (saveD61Btn) {
      saveD61Btn.addEventListener('click', function () {
        try {
          localStorage.setItem('aidnexus_task_D61', JSON.stringify(taskData['D-61']))
          d61SavedText.textContent = 'Saved at 14:08 IST'
          d61SavedStatus.hidden = false
          taskData['D-61'].offline = 'Saved at 14:08 IST'
          updateDesktopDetail('D-61')
        } catch {
          d61SavedText.textContent = 'Could not save offline copy'
          d61SavedStatus.hidden = false
        }
      })
    }

    if (updateD59Btn) {
      updateD59Btn.addEventListener('click', function () {
        try {
          localStorage.setItem('aidnexus_task_D59', JSON.stringify(taskData['D-59']))
          d59SavedText.textContent = 'Saved at 14:08 IST'
          taskData['D-59'].offline = 'Saved at 14:08 IST'
          updateD59Btn.querySelector('span:last-child').textContent = 'Saved for offline use'
          updateDesktopDetail('D-59')
        } catch {}
      })
    }

    document.querySelectorAll('.open-task-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const taskId = btn.dataset.openTask
        updateDesktopDetail(taskId)
        if (taskId === 'D-59' && headerOnline && headerOffline) {
          headerOnline.hidden = true
          headerOffline.hidden = false
        } else if (headerOnline && headerOffline) {
          headerOnline.hidden = false
          headerOffline.hidden = true
        }
      })
    })
  })()
}
