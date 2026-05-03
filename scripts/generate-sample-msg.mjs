import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = join(__dirname, '../public/mocks/sample.msg');

// Compound File Binary Format (CFBF) — minimal valid .msg
// Spec: https://docs.microsoft.com/en-us/openspecs/windows_protocols/ms-cfb
const SECTOR_SIZE = 512;
const buf = Buffer.alloc(SECTOR_SIZE * 3); // header + FAT + directory

// ── Header sector (0–511) ──────────────────────────────────────────────────
// Magic signature
buf.write('\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1', 0, 'binary');
// Minor version 0x003E, major version 3, little-endian byte order 0xFFFE
buf.writeUInt16LE(0x003e, 24);
buf.writeUInt16LE(0x0003, 26);
buf.writeUInt16LE(0xfffe, 28);
// Sector size power: 9 (2^9 = 512), mini sector size power: 6
buf.writeUInt16LE(0x0009, 30);
buf.writeUInt16LE(0x0006, 32);
// Number of FAT sectors: 1
buf.writeUInt32LE(1, 44);
// First directory sector: 1
buf.writeUInt32LE(1, 48);
// Mini stream cutoff: 4096
buf.writeUInt32LE(4096, 56);
// First mini FAT sector: FREESECT (none)
buf.writeUInt32LE(0xfffffffe, 60);
// Number of mini FAT sectors: 0
buf.writeUInt32LE(0, 64);
// First DIFAT sector: FREESECT (none)
buf.writeUInt32LE(0xfffffffe, 68);
// Number of DIFAT sectors: 0
buf.writeUInt32LE(0, 72);
// DIFAT[0]: sector 0 is the FAT sector
buf.writeUInt32LE(0, 76);
// Remaining DIFAT entries: FREESECT
for (let i = 1; i < 109; i++) buf.writeUInt32LE(0xffffffff, 76 + i * 4);

// ── Sector 0: FAT (512–1023) ───────────────────────────────────────────────
const FAT_OFF = SECTOR_SIZE;
// Sector 0 (FAT itself): FATSECT marker
buf.writeUInt32LE(0xfffffffd, FAT_OFF + 0 * 4);
// Sector 1 (directory): ENDOFCHAIN
buf.writeUInt32LE(0xfffffffe, FAT_OFF + 1 * 4);
// All other entries: FREESECT
for (let i = 2; i < 128; i++) buf.writeUInt32LE(0xffffffff, FAT_OFF + i * 4);

// ── Sector 1: Directory (1024–1535) ────────────────────────────────────────
const DIR_OFF = SECTOR_SIZE * 2;

function writeDirectoryEntry(offset, name, objectType, color, leftSib, rightSib, child, startSector, size) {
  const nameUtf16 = Buffer.from(name + '\0', 'utf16le');
  nameUtf16.copy(buf, DIR_OFF + offset);
  buf.writeUInt16LE(nameUtf16.length, DIR_OFF + offset + 64);
  buf.writeUInt8(objectType, DIR_OFF + offset + 66);
  buf.writeUInt8(color, DIR_OFF + offset + 67);
  buf.writeUInt32LE(leftSib, DIR_OFF + offset + 68);
  buf.writeUInt32LE(rightSib, DIR_OFF + offset + 72);
  buf.writeUInt32LE(child, DIR_OFF + offset + 76);
  buf.writeUInt32LE(startSector, DIR_OFF + offset + 116);
  buf.writeUInt32LE(size, DIR_OFF + offset + 120);
}

// Root entry (objectType=5, STGTY_ROOT)
writeDirectoryEntry(0, 'Root Entry', 5, 1, 0xffffffff, 0xffffffff, 0xffffffff, 0xfffffffe, 0);
// Three empty entries
for (let i = 1; i <= 3; i++) {
  buf.writeUInt8(0, DIR_OFF + i * 128 + 66); // STGTY_EMPTY
}

writeFileSync(OUTPUT, buf);
console.log(`✓ sample.msg written to ${OUTPUT} (${buf.length} bytes)`);
