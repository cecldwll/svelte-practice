<script lang="ts">
  import InlineField from "./InlineField.svelte";
  import { useInlineEdit } from "./useInlineEdit.svelte";

  type UserProfile = {
    name: string;
    email: string;
    bio: string;
  };

  const user: UserProfile = {
    name: "Jane Doe",
    email: "jane@example.com",
    bio: "Student."
  };

  async function saveProfile(updated: UserProfile) {
    await new Promise((r) => setTimeout(r, 500));
    Object.assign(user, updated);
    console.log("Profile saved:", user);
  }

  const edit = useInlineEdit(user, saveProfile);
</script>

<h2>User Profile</h2>

<InlineField label="Name" bind:value={edit.draft.name} />
<InlineField label="Email" type="email" bind:value={edit.draft.email} />
<InlineField label="Bio" type="textarea" bind:value={edit.draft.bio} />

{#if edit.isDirty()}
  <div class="actions">
    <button onclick={edit.save}>Save</button>
    <button onclick={edit.cancel}>Cancel</button>
  </div>
{/if}

<style>
  h2 {
    margin-bottom: 1rem;
  }

  .actions {
    margin-top: 1rem;
    display: flex;
    gap: 0.75rem;
  }

  .actions button {
    padding: 0.4rem 0.75rem;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .actions button:first-child {
    background: #6366f1;
    color: white;
  }

  .actions button:last-child {
    background: #333;
    color: #e5e7eb;
  }
</style>
