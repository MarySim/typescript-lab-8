export type DeepReadonly<T> = T extends object
  ? { readonly [Key in keyof T]: DeepReadonly<T[Key]> }
  : T;

export function deepFreeze<T>(obj: T): DeepReadonly<T> {
  if (obj !== null && typeof obj === 'object') {
    for (const value of Object.values(obj as Record<string, unknown>)) {
      deepFreeze(value);
    }
    Object.freeze(obj);
  }
  // Для оговорённых объектов и массивов каждое вложенное значение уже заморожено.
  return obj as DeepReadonly<T>;
}

const settings = deepFreeze({
  profile: {
    name: 'Учебный пользователь',
    preferences: { theme: 'dark' },
  },
  tasks: [{ title: 'Проверить сборку', status: { done: true } }],
});

console.log(settings);
console.log('Заморожены:', [
  settings,
  settings.profile,
  settings.profile.preferences,
  settings.tasks,
  settings.tasks[0],
  settings.tasks[0].status,
].map(Object.isFrozen));

// settings.profile.preferences.theme = 'light'; // Вложенное поле доступно только для чтения.
// settings.tasks[0].status.done = false; // Поле объекта в массиве тоже доступно только для чтения.
// settings.tasks.push({ title: 'Новая задача', status: { done: false } }); // У readonly-массива нет push.
