<script lang="ts">
  import Login from "./lib/Login.svelte";
  import UserProfile from "./js/components/UserProfile.svelte";
</script>

<main class="page">
  <h1> Svelte Practice </h1>
  <section class="card">
    <Login />
  </section>

  <section class="card">
    <UserProfile />
  </section>
</main>

<style>
  .page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
    padding-top: 3rem;
  }

  .card {
    width: 100%;
    max-width: 420px;
    padding: 1.5rem;
    background: #1b1b1b;
    border-radius: 8px;
  }
</style>
