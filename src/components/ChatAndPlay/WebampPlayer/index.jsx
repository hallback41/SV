import { useEffect, useRef } from 'react'
import Webamp from 'webamp'
import { skinUrl, playlist } from './webamp.skin'

export default function WebampPlayer({ hostId }) {
  const webampRef = useRef(null)

  useEffect(() => {
    if (webampRef.current) return

    const webamp = new Webamp({
      initialTracks: playlist,
      initialSkin: { url: skinUrl },
      options: {
        availableWindows: ['main'],
        initialWindowLayout: {
          main: { position: { x: 0, y: 0 }, open: true },
        },
      },
    })

    if (Webamp.browserIsSupported()) {
      const hostEl = document.getElementById(hostId)
      if (hostEl) {
        webamp.renderWhenReady(hostEl).then(() => {
          // Убираем кнопки закрытия и сворачивания
          const closeBtn = hostEl.querySelector('.window .close')
          const shadeBtn = hostEl.querySelector('.window .shade')
          if (closeBtn) closeBtn.style.display = 'none'
          if (shadeBtn) shadeBtn.style.display = 'none'
        })
      }
    }

    webampRef.current = webamp
  }, [hostId])

  // компонент больше не создаёт свой div — он рендерит прямо в переданный host
  return null
}
