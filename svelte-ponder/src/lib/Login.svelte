<script lang="ts">
  let email = "";
  let password = "";

  function loginHandler(event: SubmitEvent) {
    event.preventDefault();
    console.log("Login clicked", { email, password });
  }
</script>

<form onsubmit={loginHandler}>
  <label>
    Email
    <input type="email" bind:value={email} />
  </label>

  <label>
    Password
    <input type="password" bind:value={password} />
  </label>

  <button type="submit">Log In</button>
</form>

<style>
  form {
    max-width: 300px;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
</style>
