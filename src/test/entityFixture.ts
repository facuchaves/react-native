import { Entity } from '../types/entity';

export const entityFixture = (overrides: Partial<Entity> = {}): Entity => ({
  id: 1,
  name: 'Rebeca',
  score: 67,
  description: 'Una entidad',
  active: true,
  status: 'ACTIVE',
  dueDate: '2026-12-31',
  contact: {
    email: 'rebeca@example.com',
    phone: '11111111',
  },
  imageUrl: null,
  ...overrides,
});
