import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let raf

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.left = mouseX + 'px'
      dot.style.top = mouseY + 'px'
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      ring.style.left = ringX + 'px'
      ring.style.top = ringY + 'px'
      raf = requestAnimationFrame(animate)
    }

    const onMouseOver = (e) => {
      const target = e.target
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        dot.style.transform = 'translate(-50%, -50%) scale(2.5)'
        ring.style.width = '60px'
        ring.style.height = '60px'
        ring.style.borderColor = 'rgba(212,160,23,0.8)'
      } else {
        dot.style.transform = 'translate(-50%, -50%) scale(1)'
        ring.style.width = '36px'
        ring.style.height = '36px'
        ring.style.borderColor = 'rgba(212,160,23,0.4)'
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseover', onMouseOver)
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor" style={{ transition: 'transform 0.2s ease, width 0.2s ease, height 0.2s ease' }} />
      <div ref={ringRef} className="cursor-ring" style={{ transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease' }} />
    </>
  )
}
