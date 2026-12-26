/**
 * @format
 */

import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import App from '../App';

jest.mock('../src/services/entityService', () => ({
  getEntities: jest.fn(async () => ({
    items: [
      {
        id: 1,
        name: 'Rebeca',
        score: 67,
        description: 'Una entidad',
        active: true,
        status: 'ACTIVE',
        dueDate: '2026-12-31',
        contact: { email: 'rebeca@example.com', phone: '11111111' },
        imageUrl: null,
      },
    ],
    total: 1,
    page: 1,
    limit: 10,
  })),
  getEntity: jest.fn(),
  createEntity: jest.fn(),
  replaceEntity: jest.fn(),
  patchEntity: jest.fn(),
  deleteEntity: jest.fn(),
  uploadEntityImage: jest.fn(),
  deleteEntityImage: jest.fn(),
}));

test('renders the entities list from the API', async () => {
  const { getByText } = await render(<App />);
  await waitFor(() => expect(getByText('Rebeca')).toBeTruthy());
});
