// AI Chat Box v1.3 — Pure JS ZIP Archive Builder (Zero external deps, MV3 CSP-safe)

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

  class MiniZipWriter {
    constructor() {
      this.entries = [];
      this.encoder = new TextEncoder();
    }

    addText(path, text) {
      this.addBytes(path, this.encoder.encode(String(text || "")));
    }

    addBytes(path, data) {
      // Entry names are relative and cannot climb out of the archive (no "..", no leading "/" or "\").
      const cleanPath = String(path)
        .split(/[\\/]+/)
        .filter((seg) => seg && seg !== "." && seg !== "..")
        .join("/");
      const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
      const nameBytes = this.encoder.encode(cleanPath);
      this.entries.push({
        nameBytes,
        bytes,
        crc: crc32(bytes)
      });
    }

    toBlob() {
      // Classic ZIP limits: 16-bit entry count and 32-bit offsets. Above them the archive would be
      // silently corrupt, so refuse instead (ZIP64 is not implemented).
      if (this.entries.length > 0xffff) throw new Error("zip_too_many_entries");
      let projected = 0;
      for (const e of this.entries) projected += 30 + e.nameBytes.length + e.bytes.length + 46 + e.nameBytes.length;
      if (projected > 0xffffffff - 22) throw new Error("zip_too_large");
      const { dosTime, dosDate } = dosDateTime(new Date());
      const localParts = [];
      const centralParts = [];
      let offset = 0;

      for (const entry of this.entries) {
        const { nameBytes, bytes, crc } = entry;

        // Local file header (30 bytes + filename)
        const lh = new ArrayBuffer(30);
        const lv = new DataView(lh);
        lv.setUint32(0, 0x04034b50, true); // signature
        lv.setUint16(4, 20, true);         // version needed
        lv.setUint16(6, 0x0800, true);     // UTF-8 filename flag
        lv.setUint16(8, 0, true);          // compression: STORE (0)
        lv.setUint16(10, dosTime, true);
        lv.setUint16(12, dosDate, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, bytes.length, true);
        lv.setUint32(22, bytes.length, true);
        lv.setUint16(26, nameBytes.length, true);
        lv.setUint16(28, 0, true);

        localParts.push(new Uint8Array(lh), nameBytes, bytes);

        // Central directory header (46 bytes + filename)
        const ch = new ArrayBuffer(46);
        const cv = new DataView(ch);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint16(12, dosTime, true);
        cv.setUint16(14, dosDate, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, bytes.length, true);
        cv.setUint32(24, bytes.length, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);

        centralParts.push(new Uint8Array(ch), nameBytes);
        offset += 30 + nameBytes.length + bytes.length;
      }

      const centralSize = centralParts.reduce((acc, u8) => acc + u8.length, 0);

      // End of central directory record (22 bytes)
      const eocd = new ArrayBuffer(22);
      const ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(4, 0, true);
      ev.setUint16(6, 0, true);
      ev.setUint16(8, this.entries.length, true);
      ev.setUint16(10, this.entries.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, offset, true);
      ev.setUint16(20, 0, true);

      return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], {
        type: "application/zip"
      });
    }
  }

  window.MiniZipWriter = MiniZipWriter;
})();
