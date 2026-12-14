import { useState, useRef, useEffect } from 'react';
import { QrCode, Download, Copy, Check, Sparkles } from 'lucide-react';

function QrGeneratorSandbox() {
  const [text, setText] = useState('https://github.com');
  const [qrType, setQrType] = useState('URL');
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    generateQrCanvas();
  }, [text, qrType]);

  const generateQrCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = 200;
    canvas.width = size;
    canvas.height = size;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    // Grid size for QR pattern
    const cells = 21;
    const cellSize = size / cells;
    ctx.fillStyle = '#0f172a';

    // Simple deterministic QR matrix generation based on text hash
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = (hash << 5) - hash + text.charCodeAt(i);
      hash |= 0;
    }

    // Outer positioning squares
    const drawFinderPattern = (x, y) => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x * cellSize, y * cellSize, 7 * cellSize, 7 * cellSize);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect((x + 1) * cellSize, (y + 1) * cellSize, 5 * cellSize, 5 * cellSize);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect((x + 2) * cellSize, (y + 2) * cellSize, 3 * cellSize, 3 * cellSize);
    };

    drawFinderPattern(0, 0);
    drawFinderPattern(cells - 7, 0);
    drawFinderPattern(0, cells - 7);

    // Data pattern
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        // Skip finder patterns
        if ((r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7)) {
          continue;
        }

        const cellHash = (hash + r * 31 + c * 17) % 3;
        if (cellHash === 0 || (r + c) % 2 === 0) {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
        }
      }
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `qrcode_${qrType.toLowerCase()}.png`;
    a.click();
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="sandbox-card glass-card">
      <div className="sandbox-header">
        <div className="sandbox-title">
          <QrCode size={18} className="text-gold" />
          <h4>Live QR Code Generator Tool</h4>
        </div>
        <span className="sandbox-badge"><Sparkles size={12} /> Interactive Sandbox</span>
      </div>

      <div className="sandbox-body">
        <div className="sandbox-controls">
          <div className="form-group">
            <label>Data Category</label>
            <div className="type-pills">
              {['URL', 'Text', 'Email', 'Phone'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`type-pill ${qrType === t ? 'active' : ''}`}
                  onClick={() => {
                    setQrType(t);
                    if (t === 'URL') setText('https://github.com');
                    else if (t === 'Email') setText('anwarmulla1717@gmail.com');
                    else if (t === 'Phone') setText('+91 8971987220');
                    else setText('Hello from Anwar Mulla!');
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Content to Encode</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text or URL..."
            />
          </div>

          <div className="sandbox-actions">
            <button type="button" className="btn-sandbox" onClick={handleDownload}>
              <Download size={15} /> Download PNG
            </button>
            <button type="button" className="btn-sandbox-outline" onClick={handleCopyText}>
              {copied ? <Check size={15} className="text-emerald" /> : <Copy size={15} />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
          </div>
        </div>

        <div className="sandbox-preview">
          <div className="qr-frame">
            <canvas ref={canvasRef} />
          </div>
          <span className="qr-caption">{qrType} QR Preview</span>
        </div>
      </div>
    </div>
  );
}

export default QrGeneratorSandbox;
