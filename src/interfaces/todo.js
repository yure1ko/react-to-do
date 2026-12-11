/**
 * @typedef {Object} Todo
 * @property {string}  id         Benzersiz kimlik
 * @property {string}  text       Görev metni
 * @property {boolean} completed  Tamamlandı mı?
 * @property {string}  createdAt  ISO tarih
 */

/** @returns {Todo} */
export const createTodo = (text) => ({
  id: crypto.randomUUID(),
  text: text.trim(),
  completed: false,
  createdAt: new Date().toISOString(),
});
