import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'

export default function QRView() {
  const defaultUrl = `${window.location.origin}${window.location.pathname}#hall`
  const [url, setUrl] = useState(defaultUrl)
  const canvasRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!canvasRef.current) return
    QRCode.toCanvas(
      canvasRef.current,
      url || ' ',
      { width: 240, margin: 1, color: { dark: '#17130D', light: '#F4EFE4' } },
      () => {},
    )
  }, [url])

  function download() {
    const link = document.createElement('a')
    link.download = 'hall-of-fame-qr.png'
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  function copy() {
    navigator.clipboard?.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section className="qr">
      <header className="merch-head">
        <h2>Share the drop</h2>
        <p className="hall-sub">Scan to open the Hall of Fame</p>
      </header>

      <div className="qr-card">
        <canvas ref={canvasRef} className="qr-canvas" />
      </div>

      <label className="field">
        <span>Link the code points to</span>
        <input value={url} onChange={(e) => setUrl(e.target.value)} />
      </label>

      <div className="qr-actions">
        <button className="ghost-btn" onClick={copy}>
          {copied ? 'Copied' : 'Copy link'}
        </button>
        <button className="book-btn" onClick={download}>
          Download QR
        </button>
      </div>
    </section>
  )
}
