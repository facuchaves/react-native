import { entityFixture } from '../../test/entityFixture';
import {
  emptyEntityForm,
  entityToForm,
  formToPatchPayload,
  formToWritePayload,
  isEmptyPatch,
  validateEntityForm,
} from './entityForm';

describe('entityForm', () => {
  it('builds an empty form and maps an entity', () => {
    expect(emptyEntityForm().status).toBe('DRAFT');
    expect(entityToForm(entityFixture({ description: null, dueDate: null }))).toEqual(
      expect.objectContaining({
        description: '',
        dueDate: '',
      }),
    );
  });

  it('maps form values to a write payload without id', () => {
    const payload = formToWritePayload({
      ...emptyEntityForm(),
      name: '  Ana  ',
      score: 10,
      description: '  ',
      contact: { email: ' ana@example.com ', phone: '' },
    });

    expect(payload).toEqual({
      name: 'Ana',
      score: 10,
      description: null,
      active: true,
      status: 'DRAFT',
      dueDate: null,
      contact: { email: 'ana@example.com', phone: null },
    });
    expect(payload).not.toHaveProperty('id');
  });

  it('builds a partial patch and detects empty patches', () => {
    const original = entityFixture();
    const form = entityToForm(original);
    expect(isEmptyPatch(formToPatchPayload(original, form))).toBe(true);

    const patch = formToPatchPayload(original, { ...form, score: 80 });
    expect(patch).toEqual({ score: 80 });
    expect(patch).not.toHaveProperty('id');
  });

  it('requires name and email', () => {
    expect(validateEntityForm(emptyEntityForm())).toEqual({
      name: 'entity.form.validations.required',
      email: 'entity.form.validations.required',
    });
    expect(
      validateEntityForm({ ...emptyEntityForm(), name: 'A', score: Number.NaN }),
    ).toEqual({
      email: 'entity.form.validations.required',
      score: 'entity.form.validations.required',
    });
  });

  it('patches every changed write field', () => {
    const original = entityFixture();
    const patch = formToPatchPayload(original, {
      ...entityToForm(original),
      name: 'Otro',
      description: 'nueva',
      active: false,
      status: 'ARCHIVED',
      dueDate: '',
      contact: { email: 'otro@example.com', phone: '' },
    });
    expect(patch).toEqual(
      expect.objectContaining({
        name: 'Otro',
        description: 'nueva',
        active: false,
        status: 'ARCHIVED',
        dueDate: null,
      }),
    );
  });
});
