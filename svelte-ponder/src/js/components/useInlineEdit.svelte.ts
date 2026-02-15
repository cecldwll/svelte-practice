export function useInlineEdit<T extends object>(
  source: T,
  onSave: (updated: T) => Promise<void>
) {
  const state = $state({
    draft: structuredClone(source),
    isDirty: false,
    isSaving: false
  });

  function update<K extends keyof T>(key: K, value: T[K]) {
    state.draft[key] = value;
    state.isDirty = true;
  }

  async function save() {
    state.isSaving = true;
    await onSave(state.draft);
    state.isDirty = false;
    state.isSaving = false;
  }

  function cancel() {
    state.draft = structuredClone(source);
    state.isDirty = false;
  }

  return {
    get draft() {
      return state.draft;
    },
    isDirty: () => state.isDirty,
    isSaving: () => state.isSaving,
    update,
    save,
    cancel
  };
}
