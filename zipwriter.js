// AI Chat Box v1.9.41 — Streaming DEFLATE ZIP Archive Builder (Zero external deps, MV3 CSP-safe)

(function () {
  const CRC_TABLE = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    CRC_TABLE[n] = c >>> 0;
  }

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function dosDateTime(date = new Date()) {
    const year = Math.max(1980, date.getFullYear());
    const dosTime =
      ((date.getHours() & 0x1f) << 11) |
      ((date.getMinutes() & 0x3f) << 5) |
      ((date.getSeconds() >> 1) & 0x1f);
    const dosDate =
      (((year - 1980) & 0x7f) << 9) |
      (((date.getMonth() + 1) & 0x0f) << 5) |
      (date.getDate() & 0x1f);
    return { dosTime, dosDate };
  }

  // Already-compressed extensions don't shrink under DEFLATE; skip CPU work for them.
  const INCOMPRESSIBLE_EXT = /\.(png|jpe?g|gif|webp|avif|mp3|m4a|aac|ogg|opus|mp4|webm|mov|zip|gz|bz2|xz|7z|rar|woff2?)$/i;

  function shouldDeflate(path, byteLength) {
    if (byteLength < 64) return false;
    if (typeof CompressionStream === "undefined") return false;
    return !INCOMPRESSIBLE_EXT.test(path);
  }

  async function deflateRawBytes(bytes) {
    const cs = new CompressionStream("deflate-raw");
    const writer = cs.writable.getWriter();
    const writePromise = writer.write(bytes).then(() => writer.close());
    const reader = cs.readable.getReader();
    const chunks = [];
    let total = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      chunks.push(value);
      total += value.byteLength;
    }
    await writePromise;
    const out = new Uint8Array(total);
    let pos = 0;
    for (const chunk of chunks) {
      out.set(chunk, pos);
      pos += chunk.byteLength;
    }
    return out;
  }

  function sanitizeZipPath(path) {
    return String(path)
      .split(/[\\/]+/)
      .filter((seg) => seg && seg !== "." && seg !== "..")
      .join("/");
  }

  class MiniZipWriter {
    constructor() {
      this.encoder = new TextEncoder();
      this.pending = [];     // queued raw entries (used by sync addText/addBytes + toBlob)
      this.finalized = [];   // already-compressed/encoded entries (used by streaming addTextAsync/addBytesAsync)
      this.localParts = [];  // sequential local header + payload Blobs/Uint8Arrays (backed by Blob storage)
      this.offset = 0;
      this.centralBytes = 0;  // running size of the central directory (avoids re-summing every entry)
    }

    _pushRecord(cleanPath, rawBytes, payloadBytes, method) {
      if (this.finalized.length >= 0xffff) throw new Error("zip_too_many_entries");
      const nameBytes = this.encoder.encode(cleanPath);
      const uncompressedSize = rawBytes.byteLength;
      const compressedSize = payloadBytes.byteLength;
      const recordBytes = 30 + nameBytes.length + compressedSize;
      const centralBytes = 46 + nameBytes.length;
      // Classic 32-bit ZIP limit check
      if (this.offset + recordBytes + this.centralBytes + centralBytes > 0xffffffff - 22) {
        throw new Error("zip_too_large");
      }

      const { dosTime, dosDate } = dosDateTime(new Date());
      const crc = crc32(rawBytes);

      const lh = new ArrayBuffer(30);
      const lv = new DataView(lh);
      lv.setUint32(0, 0x04034b50, true); // local file header signature
      lv.setUint16(4, 20, true);         // version needed (2.0 for DEFLATE)
      lv.setUint16(6, 0x0800, true);     // UTF-8 filename flag
      lv.setUint16(8, method, true);     // 8 = DEFLATE, 0 = STORE
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, compressedSize, true);
      lv.setUint32(22, uncompressedSize, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);

      // Wrap this entry into a single Blob part immediately so JS heap doesn't hold duplicate copies
      this.localParts.push(new Blob([lh, nameBytes, payloadBytes]));

      this.finalized.push({
        nameBytes,
        crc,
        method,
        dosTime,
        dosDate,
        compressedSize,
        uncompressedSize,
        offset: this.offset
      });
      this.offset += recordBytes;
      this.centralBytes += centralBytes;
    }

    // Streaming async methods: compress immediately and release raw input buffer right away
    async addTextAsync(path, text) {
      await this.addBytesAsync(path, this.encoder.encode(String(text || "")));
    }

    async addBytesAsync(path, data) {
      const cleanPath = sanitizeZipPath(path);
      const rawBytes = data instanceof Uint8Array ? data : new Uint8Array(data);
      let payloadBytes = rawBytes;
      let method = 0;

      if (shouldDeflate(cleanPath, rawBytes.byteLength)) {
        try {
          const deflated = await deflateRawBytes(rawBytes);
          // Only use DEFLATE if it actually saved space
          if (deflated.byteLength < rawBytes.byteLength) {
            payloadBytes = deflated;
            method = 8;
          }
        } catch (_) {
          // Fallback to STORE if CompressionStream fails on any environment
        }
      }

      this._pushRecord(cleanPath, rawBytes, payloadBytes, method);
    }

    // Backward-compatible synchronous methods
    addText(path, text) {
      this.addBytes(path, this.encoder.encode(String(text || "")));
    }

    addBytes(path, data) {
      const cleanPath = sanitizeZipPath(path);
      const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
      this.pending.push({ cleanPath, bytes });
    }

    async toBlobAsync() {
      while (this.pending.length > 0) {
        const next = this.pending.shift();
        await this.addBytesAsync(next.cleanPath, next.bytes);
      }
      return this._assembleBlob();
    }

    toBlob() {
      while (this.pending.length > 0) {
        const next = this.pending.shift();
        this._pushRecord(next.cleanPath, next.bytes, next.bytes, 0);
      }
      return this._assembleBlob();
    }

    _assembleBlob() {
      const centralParts = [];
      for (const entry of this.finalized) {
        const ch = new ArrayBuffer(46);
        const cv = new DataView(ch);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, entry.method, true);
        cv.setUint16(12, entry.dosTime, true);
        cv.setUint16(14, entry.dosDate, true);
        cv.setUint32(16, entry.crc, true);
        cv.setUint32(20, entry.compressedSize, true);
        cv.setUint32(24, entry.uncompressedSize, true);
        cv.setUint16(28, entry.nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, entry.offset, true);
        centralParts.push(ch, entry.nameBytes);
      }

      const centralSize = centralParts.reduce((acc, part) => acc + part.byteLength, 0);

      const eocd = new ArrayBuffer(22);
      const ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(4, 0, true);
      ev.setUint16(6, 0, true);
      ev.setUint16(8, this.finalized.length, true);
      ev.setUint16(10, this.finalized.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, this.offset, true);
      ev.setUint16(20, 0, true);

      const blob = new Blob([...this.localParts, ...centralParts, eocd], {
        type: "application/zip"
      });
      // Release references so memory can be reclaimed immediately
      this.localParts = [];
      this.finalized = [];
      this.offset = 0;
      this.centralBytes = 0;
      return blob;
    }
  }

  window.MiniZipWriter = MiniZipWriter;
})();
