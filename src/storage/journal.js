import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { randomUUID } from 'node:crypto';

export class JournalStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.writeQueue = Promise.resolve();
  }

  async _ensureDir() {
    await mkdir(dirname(this.filePath), { recursive: true });
  }

  async _readAllUnlocked() {
    try {
      const raw = await readFile(this.filePath, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      if (err && err.code === 'ENOENT') return [];
      throw err;
    }
  }

  async _writeAllUnlocked(items) {
    await this._ensureDir();
    const tmpPath = `${this.filePath}.tmp`;
    await writeFile(tmpPath, JSON.stringify(items, null, 2), 'utf8');
    await rename(tmpPath, this.filePath);
  }

  _canAccess(item, { ownerId = null, enforceOwnership = false, allowLegacy = false } = {}) {
    if (!enforceOwnership) return true;
    if (!item.ownerId) return allowLegacy;
    return item.ownerId === ownerId;
  }

  _toPublicEntry(item) {
    if (!item || typeof item !== 'object') return item;
    const { ownerId: _omitOwner, ...rest } = item;
    return rest;
  }

  async list(options = {}) {
    await this.writeQueue;
    const items = await this._readAllUnlocked();
    return items
      .filter((item) => this._canAccess(item, options))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
      .map((item) => this._toPublicEntry(item));
  }

  async add(reading, { ownerId = null } = {}) {
    const entry = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ...(ownerId ? { ownerId } : {}),
      ...reading
    };
    this.writeQueue = this.writeQueue.then(async () => {
      const items = await this._readAllUnlocked();
      items.unshift(entry);

      // Giới hạn riêng từng phiên khách (tối đa 50 bản ghi) để khách ngoài không đẩy mất nhật ký của máy chủ
      const trimmed = [];
      let ownerCount = 0;
      for (const item of items) {
        if (ownerId && ownerId !== 'local-host' && item.ownerId === ownerId) {
          ownerCount += 1;
          if (ownerCount > 50) continue;
        }
        trimmed.push(item);
        if (trimmed.length >= 500) break;
      }

      await this._writeAllUnlocked(trimmed);
    });
    await this.writeQueue;
    return this._toPublicEntry(entry);
  }

  async remove(id, options = {}) {
    let removed = false;
    this.writeQueue = this.writeQueue.then(async () => {
      const items = await this._readAllUnlocked();
      const next = items.filter((item) => {
        if (item.id !== id) return true;
        if (!this._canAccess(item, options)) return true;
        removed = true;
        return false;
      });
      if (removed) {
        await this._writeAllUnlocked(next);
      }
    });
    await this.writeQueue;
    return removed;
  }

  async updateNote(id, verificationNote, options = {}) {
    const cleanNote = String(verificationNote || '').trim().slice(0, 500);
    let updated = null;
    this.writeQueue = this.writeQueue.then(async () => {
      const items = await this._readAllUnlocked();
      const next = items.map((item) => {
        if (item.id !== id || !this._canAccess(item, options)) return item;
        const patched = {
          ...item,
          verificationNote: cleanNote,
          verifiedAt: cleanNote ? new Date().toISOString() : null
        };
        updated = patched;
        return patched;
      });
      if (updated) {
        await this._writeAllUnlocked(next);
      }
    });
    await this.writeQueue;
    return this._toPublicEntry(updated);
  }
}
