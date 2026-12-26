export function addTag(tags: readonly string[], tag: string): string[] {
  return tags.includes(tag) ? [...tags] : [...tags, tag];
}

export function removeTag(tags: readonly string[], tag: string): string[] {
  return tags.filter(current => current !== tag);
}

export function mergeTags(first: readonly string[], second: readonly string[]): string[] {
  return [...new Set([...first, ...second])];
}

const tags = ['TypeScript', 'Node.js', 'TypeScript'];
const extra = ['Node.js', 'typescript', 'npm'];
console.log('Добавление:', addTag(tags, 'ESM'));
console.log('Уже есть:', addTag(tags, 'Node.js'));
console.log('Удаление:', removeTag(tags, 'TypeScript'));
console.log('Объединение:', mergeTags(tags, extra));
console.log('Исходные массивы:', tags, extra);
