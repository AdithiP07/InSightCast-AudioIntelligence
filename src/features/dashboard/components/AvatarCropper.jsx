import { useCallback, useEffect, useRef, useState } from 'react';

export const AvatarCropper = ({ src, onSave, onCancel }) => {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const stateRef = useRef({ dragging: false, startX: 0, startY: 0, offX: 0, offY: 0, zoom: 1 });
  const [loaded, setLoaded] = useState(false);
  const [zoom, setZoom] = useState(1);

  const SIZE = 280; // canvas display size
  const OUT = 512; // output resolution

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    const img = imgRef.current;
    if (!ctx || !img) return;
    const s = stateRef.current;
    ctx.clearRect(0, 0, SIZE, SIZE);

    // Fill background
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, SIZE, SIZE);

    // Calculate scale to fit the shorter side
    const aspect = img.naturalWidth / img.naturalHeight;
    let drawW, drawH;
    if (aspect > 1) {
      drawH = SIZE * s.zoom;
      drawW = drawH * aspect;
    } else {
      drawW = SIZE * s.zoom;
      drawH = drawW / aspect;
    }

    const x = (SIZE - drawW) / 2 + s.offX;
    const y = (SIZE - drawH) / 2 + s.offY;
    ctx.drawImage(img, x, y, drawW, drawH);

    // Circle mask overlay
    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }, []);

  useEffect(() => {
    if (loaded) draw();
  }, [loaded, zoom, draw]);

  const onMouseDown = (e) => {
    const s = stateRef.current;
    s.dragging = true;
    s.startX = e.clientX - s.offX;
    s.startY = e.clientY - s.offY;
  };

  const onMouseMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.offX = e.clientX - s.startX;
    s.offY = e.clientY - s.startY;
    draw();
  };

  const onMouseUp = () => { stateRef.current.dragging = false; };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    const s = stateRef.current;
    s.dragging = true;
    s.startX = t.clientX - s.offX;
    s.startY = t.clientY - s.offY;
  };
  const onTouchMove = (e) => {
    e.preventDefault();
    const t = e.touches[0];
    const s = stateRef.current;
    if (!s.dragging) return;
    s.offX = t.clientX - s.startX;
    s.offY = t.clientY - s.startY;
    draw();
  };
  const onTouchEnd = () => { stateRef.current.dragging = false; };

  const onZoom = (val) => {
    const z = parseFloat(val);
    setZoom(z);
    stateRef.current.zoom = z;
    draw();
  };

  const save = () => {
    // Render at high res
    const out = document.createElement("canvas");
    out.width = OUT;
    out.height = OUT;
    const ctx = out.getContext("2d");
    const img = imgRef.current;
    const s = stateRef.current;
    const scale = OUT / SIZE;

    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, OUT, OUT);

    const aspect = img.naturalWidth / img.naturalHeight;
    let drawW, drawH;
    if (aspect > 1) {
      drawH = SIZE * s.zoom;
      drawW = drawH * aspect;
    } else {
      drawW = SIZE * s.zoom;
      drawH = drawW / aspect;
    }
    const x = (SIZE - drawW) / 2 + s.offX;
    const y = (SIZE - drawH) / 2 + s.offY;

    ctx.drawImage(img, x * scale, y * scale, drawW * scale, drawH * scale);
    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.arc(OUT / 2, OUT / 2, OUT / 2, 0, Math.PI * 2);
    ctx.fill();

    onSave(out.toDataURL("image/png"));
  };

  return (
    <div className="modal-scrim" onClick={onCancel}>
      <div className="modal" style={{ maxWidth: 380, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
        <div className="panel-head" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 16 }}>Position Your Photo</h2>
          <button className="round-btn" aria-label="Cancel" onClick={onCancel}>Cancel</button>
        </div>

        {/* Hidden image for loading */}
        <img ref={imgRef} src={src} alt="" style={{ display: "none" }}
          onLoad={() => { setLoaded(true); stateRef.current = { ...stateRef.current, offX: 0, offY: 0, zoom: 1 }; setZoom(1); }} />

        {/* Canvas */}
        <div style={{ display: "inline-block", borderRadius: "50%", overflow: "hidden", cursor: "grab", border: "3px solid var(--line)", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
          <canvas ref={canvasRef} width={SIZE} height={SIZE}
            style={{ width: SIZE, height: SIZE, display: "block", touchAction: "none" }}
            onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} />
        </div>

        <p style={{ fontSize: 12, color: "var(--muted)", margin: "12px 0 4px" }}>Drag to reposition</p>

        {/* Zoom slider */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 20px" }}>
          
          <input type="range" min="0.5" max="3" step="0.05" value={zoom}
            onChange={(e) => onZoom(e.target.value)}
            style={{ flex: 1, accentColor: "var(--primary, #1F5F97)" }} />
          
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 16 }}>
          <button className="act" style={{ width: "auto", padding: "8px 20px", fontSize: 13 }} onClick={onCancel}>Cancel</button>
          <button className="btn-solid" onClick={save}>Save Photo</button>
        </div>
      </div>
    </div>
  );
};
