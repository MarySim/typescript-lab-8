export type UserId = string & { readonly brand: unique symbol };

export function isUserId(value: unknown): value is UserId {
  return typeof value === 'string'
    && value.length === 36
    && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value);
}

function getUserProfile(id: UserId): { id: UserId; name: string } {
  return { id, name: 'Учебный пользователь' };
}

const inputs: unknown[] = ['123e4567-e89b-12d3-a456-426614174000', 'abc-123', 123];
for (const input of inputs) {
  if (isUserId(input)) {
    console.log(getUserProfile(input));
  } else {
    console.log('Некорректный UserId:', input);
  }
}
