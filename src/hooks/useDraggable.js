// /src/hooks/useDraggable.js
import { useRef, useEffect } from 'react'

export default function useDraggable({
  handleRef,
  boundsRef,
  initial = { x: 0, y: 0 },
  scale = 0.85, // <— масштаб окна ICQ здесь
  ignoreSelector = 'button, a, input, textarea, [data-no-drag]',
} = {}) {
  const nodeRef = useRef(null)
  const pos = useRef({ ...initial })
  const raf = useRef(null)

  useEffect(() => {
    const node = nodeRef.current
    const handle = handleRef?.current || node
    if (!node || !handle) return

    let dragging = false
    let start = { x: 0, y: 0 }

    node.style.position = 'absolute'
    node.style.top = 0
    node.style.left = 0
    node.style.transformOrigin = 'top left' // <—
    node.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) scale(${scale})`
    node.style.willChange = 'transform'
    handle.style.touchAction = 'none'
    handle.style.cursor = 'move'
    node.style.zIndex = 2

    const getBounds = () => {
      const el = boundsRef?.current || node.parentElement
      return el?.getBoundingClientRect()
    }

    const apply = (x, y) => {
      // getBoundingClientRect уже возвращает размер с учётом scale — отдельной математики не нужно
      const b = getBounds()
      if (b) {
        const n = node.getBoundingClientRect()
        const maxX = Math.max(0, b.width - n.width)
        const maxY = Math.max(0, b.height - n.height)
        x = Math.min(Math.max(0, x), maxX)
        y = Math.min(Math.max(0, y), maxY)
      }
      pos.current = { x, y }
      node.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
    }

    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return
      if (ignoreSelector && e.target.closest(ignoreSelector)) return
      dragging = true
      handle.setPointerCapture?.(e.pointerId)
      start = { x: e.clientX - pos.current.x, y: e.clientY - pos.current.y }
      e.preventDefault()
    }
    const onPointerMove = (e) => {
      if (!dragging) return
      const nx = e.clientX - start.x
      const ny = e.clientY - start.y
      if (raf.current) cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(() => apply(nx, ny))
    }
    const onPointerUp = (e) => {
      if (!dragging) return
      dragging = false
      handle.releasePointerCapture?.(e.pointerId)
    }

    handle.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    // начальная позиция чуть отступим от угла
    apply(initial.x ?? 8, initial.y ?? 8)

    return () => {
      handle.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [handleRef, boundsRef, initial.x, initial.y, ignoreSelector, scale])

  return nodeRef
}
