<script lang="ts">
  let {
    label,
    value = $bindable(),
    type = "text"
  } = $props<{
    label: string;
    value: string;
    type?: "text" | "email" | "textarea";
  }>();

  let isEditing = $state(false);
  let originalValue = value;

  let buttonRef = $state<HTMLButtonElement | null>(null);

  function startEdit() {
    originalValue = value;
    isEditing = true;
  }

  function commitEdit() {
    isEditing = false;
    buttonRef?.focus();
  }

  function cancelEdit() {
    value = originalValue;
    isEditing = false;
    buttonRef?.focus();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Enter" && type !== "textarea") {
      e.preventDefault();
      commitEdit();
    }
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  }
</script>

<div class="field">
  <div class="label">{label}</div>

  {#if isEditing}
    {#if type === "textarea"}
      <textarea
        bind:value
        aria-label={label}
        onblur={commitEdit}
        onkeydown={handleKeydown}
      ></textarea>
    {:else}
      <input
        {type}
        bind:value
        aria-label={label}
        onblur={commitEdit}
        onkeydown={handleKeydown}
      />
    {/if}
  {:else}
    <button
      type="button"
      class="value"
      aria-label={`Edit ${label}`}
      bind:this={buttonRef}
      onclick={startEdit}
    >
      {value}
    </button>
  {/if}
</div>

<style>
  .field {
    margin-bottom: 1.25rem;
  }

  .label {
    font-size: 0.75rem;
    color: #9ca3af;
    margin-bottom: 0.25rem;
  }

  .value {
    all: unset;
    cursor: pointer;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    color: #e5e7eb;
  }

  .value:hover,
  .value:focus-visible {
    background: #2a2a2a;
    outline: none;
  }

  input,
  textarea {
    width: 100%;
    padding: 0.4rem 0.5rem;
    border-radius: 4px;
    border: 1px solid #444;
    background: #1f1f1f;
    color: #e5e7eb;
  }

  input:focus,
  textarea:focus {
    outline: none;
    border-color: #6366f1;
  }
</style>
