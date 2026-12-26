export interface Repository<T extends { id: string }> {
  create(item: T): T;
  findById(id: string): T | undefined;
  update(id: string, changes: Partial<Omit<T, 'id'>>): T | undefined;
  delete(id: string): boolean;
}

export class MemoryRepository<T extends { id: string }> implements Repository<T> {
  private readonly items = new Map<string, T>();

  create(item: T): T {
    if (this.items.has(item.id)) {
      throw new Error('Запись с таким id уже существует: ' + item.id);
    }
    this.items.set(item.id, { ...item });
    return { ...item };
  }

  findById(id: string): T | undefined {
    const item = this.items.get(id);
    return item && { ...item };
  }

  update(id: string, changes: Partial<Omit<T, 'id'>>): T | undefined {
    const item = this.items.get(id);
    if (!item) return undefined;

    const updated = { ...item, ...changes, id: item.id };
    this.items.set(id, updated);
    return { ...updated };
  }

  delete(id: string): boolean {
    return this.items.delete(id);
  }
}

type Book = { id: string; title: string; year: number };

const books = new MemoryRepository<Book>();
const book = { id: 'book-1', title: 'Введение в TypeScript', year: 2024 };

console.log('Создание:', books.create(book));
console.log('Поиск:', books.findById(book.id));
console.log('Обновление:', books.update(book.id, { year: 2025 }));
try {
  books.create(book);
} catch (error) {
  if (!(error instanceof Error)) throw error;
  console.log(error.message);
}
console.log('Удаление:', books.delete(book.id));
console.log('Отсутствующая запись:', books.findById(book.id), books.update(book.id, { year: 2026 }), books.delete(book.id));
