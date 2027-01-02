import { entityFixture } from '../../test/entityFixture';
import {
  emptyEntityForm,
  entityToForm,
  formToPatchPayload,
  formToWritePayload,
  isEmptyPatch,
} from './entityForm';
import {
  allEntityFormFieldsTouched,
  isEntityFormValid,
  refreshActiveFieldErrors,
  validateEntityField,
  validateEntityForm,
} from './entityFormValidation';

describe('entityForm', () => {
  it('builds an empty form and maps an entity', () => {
    expect(emptyEntityForm().status).toBe('DRAFT');
    expect(entityToForm(entityFixture({ description: null, dueDate: null }))).toEqual(
      expect.objectContaining({
        score: '67',
        description: '',
        dueDate: '',
      }),
    );
  });

  it('maps form values to a write payload without id', () => {
    const payload = formToWritePayload({
      ...emptyEntityForm(),
      name: '  Ana  ',
      score: '10',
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

  it('keeps malformed score text until the write payload', () => {
    expect(
      formToWritePayload({
        ...emptyEntityForm(),
        name: 'Ana',
        score: '-1',
        contact: { email: 'ana@example.com', phone: '' },
      }).score,
    ).toBe(-1);
    expect(
      formToWritePayload({
        ...emptyEntityForm(),
        name: 'Ana',
        score: '10.5',
        contact: { email: 'ana@example.com', phone: '' },
      }).score,
    ).toBe(10.5);
  });

  it('builds a partial patch and detects empty patches', () => {
    const original = entityFixture();
    const form = entityToForm(original);
    expect(isEmptyPatch(formToPatchPayload(original, form))).toBe(true);

    const patch = formToPatchPayload(original, { ...form, score: '80' });
    expect(patch).toEqual({ score: 80 });
    expect(patch).not.toHaveProperty('id');
  });

  it('requires name and email', () => {
    expect(validateEntityForm(emptyEntityForm())).toEqual({
      name: 'entity.form.validations.required',
      email: 'entity.form.validations.required',
    });
    expect(
      validateEntityForm({ ...emptyEntityForm(), name: 'A', score: '-' }),
    ).toEqual({
      email: 'entity.form.validations.required',
      score: 'entity.form.validations.scoreInteger',
    });
  });

  it('rejects invalid email, score range, description and date', () => {
    const valid = {
      ...emptyEntityForm(),
      name: 'Ana',
      contact: { email: 'ana@example.com', phone: '' },
    };
    expect(isEntityFormValid(valid)).toBe(true);
    expect(
      validateEntityField('email', {
        ...valid,
        contact: { email: 'bad', phone: '' },
      }),
    ).toBe('entity.form.validations.email');
    expect(validateEntityField('score', { ...valid, score: '' })).toBe(
      'entity.form.validations.required',
    );
    expect(validateEntityField('score', { ...valid, score: '101' })).toBe(
      'entity.form.validations.scoreRange',
    );
    expect(validateEntityField('score', { ...valid, score: '-1' })).toBe(
      'entity.form.validations.scoreRange',
    );
    expect(
      validateEntityField('description', {
        ...valid,
        description: 'x'.repeat(501),
      }),
    ).toBe('entity.form.validations.descriptionMax');
    expect(validateEntityField('dueDate', { ...valid, dueDate: 'ayer' })).toBe(
      'entity.form.validations.dueDate',
    );
    expect(
      validateEntityField('dueDate', { ...valid, dueDate: '2026-13-40' }),
    ).toBe('entity.form.validations.dueDate');
    expect(
      validateEntityField('status', {
        ...valid,
        status: 'UNKNOWN' as typeof valid.status,
      }),
    ).toBe('entity.form.validations.status');
    expect(
      validateEntityField('active', {
        ...valid,
        active: 'yes' as unknown as boolean,
      }),
    ).toBe('entity.form.validations.required');
  });

  it('refreshes visible or already checked field errors', () => {
    const valid = {
      ...emptyEntityForm(),
      name: 'Ana',
      contact: { email: 'ana@example.com', phone: '' },
    };
    const visible = { email: 'entity.form.validations.email' };

    expect(refreshActiveFieldErrors({}, {}, valid)).toEqual({});
    expect(allEntityFormFieldsTouched().email).toBe(true);
    expect(
      refreshActiveFieldErrors({}, visible, {
        ...valid,
        contact: { email: 'bad-email', phone: '' },
      }),
    ).toBe(visible);
    expect(
      refreshActiveFieldErrors({}, visible, {
        ...valid,
        contact: { email: '', phone: '' },
      }),
    ).toEqual({ email: 'entity.form.validations.required' });
    expect(refreshActiveFieldErrors({}, visible, valid)).toEqual({});
    expect(
      refreshActiveFieldErrors({ name: true }, {}, { ...valid, name: '' }),
    ).toEqual({ name: 'entity.form.validations.required' });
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
