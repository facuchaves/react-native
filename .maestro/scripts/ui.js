function post(steps) {
  const response = http.post('http://127.0.0.1:18099/device', {
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ op: 'seq', steps: steps }),
  });

  if (!response.ok) {
    throw new Error('El helper del dispositivo falló: ' + response.body);
  }
}

function tap(id) {
  return { op: 'tap', id: id };
}

function type(text) {
  return { op: 'type', text: text };
}

function clear() {
  return { op: 'clear' };
}

function erase(count) {
  return { op: 'erase', count: count };
}

function key(name) {
  return { op: 'key', key: name };
}

function pause(ms) {
  return { op: 'pause', ms: ms };
}

function save(id) {
  return [key('escape'), pause(100), tap(id)];
}

const SCREEN_READY_MS = 350;

function fillField(id, text, shouldClear) {
  const steps = [tap(id)];
  if (shouldClear) {
    steps.push(clear());
  }
  steps.push(type(text));
  return steps;
}

const actions = {
  openList: function () {
    return [tap('logbox_close_id'), tap('entities_tab_id')];
  },
  search: function () {
    return [
      tap('search_entity_name_id'),
      clear(),
      type(output.searchText || ''),
      tap('search_entity_submit_id'),
    ];
  },
  openCreate: function () {
    return [tap('add_entity_button_id'), pause(SCREEN_READY_MS)];
  },
  fillNameEmail: function () {
    return fillField('name_test_id', output.entityName).concat(
      fillField('email_test_id', output.entityEmail),
    );
  },
  fillName: function () {
    return fillField('name_test_id', output.typedText || output.entityName);
  },
  fillUpdatedName: function () {
    return fillField('name_test_id', output.updatedName, true);
  },
  fillEmail: function () {
    return fillField(
      'email_test_id',
      output.typedText || output.entityEmail,
      Boolean(output.eraseCount),
    );
  },
  fillScore: function () {
    return fillField('score_test_id', output.typedText, true);
  },
  tapName: function () {
    return [tap('name_test_id')];
  },
  tapEmail: function () {
    return [tap('email_test_id')];
  },
  tapEmailAfterNameError: function () {
    return [tap('email_after_name_error')];
  },
  tapScore: function () {
    return [tap('score_test_id')];
  },
  clearName: function () {
    return [tap('name_test_id'), clear()];
  },
  dismissKeyboard: function () {
    return [key('escape')];
  },
  saveCreate: function () {
    return save('save_create_entity_button_id');
  },
  saveEdit: function () {
    return save('save_edit_entity_button_id');
  },
  savePatch: function () {
    return save('save_patch_entity_button_id');
  },
  cancelCreate: function () {
    return [tap('cancel_create_entity_button_id')];
  },
  cancelCreateAfterError: function () {
    return [tap('cancel_after_error')];
  },
  cancelEdit: function () {
    return [tap('cancel_after_error')];
  },
  cancelPatch: function () {
    return [tap('cancel_after_error')];
  },
  openEdit: function () {
    return [tap('detail_edit_id')];
  },
  openPatch: function () {
    return [tap('detail_patch_id')];
  },
  openFirstRow: function () {
    return [tap('first_entity_row'), tap('first_entity_row')];
  },
  deleteDetail: function () {
    return [tap('detail_delete_id')];
  },
  confirmDelete: function () {
    return [tap('confirm_delete_yes')];
  },
  back: function () {
    return [key('back')];
  },
};

const action = actions[output.uiAction];
if (!action) {
  throw new Error('Acción UI desconocida: ' + output.uiAction);
}

post(action());
