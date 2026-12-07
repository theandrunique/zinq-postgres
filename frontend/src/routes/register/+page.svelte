<script lang="ts">
  import { resolve } from "$app/paths";
  import { AuthError, auth } from "$lib/auth.svelte.ts";
  import { Alert, Button, TextField } from "$lib/components/ui/index.ts";

  let username = $state("");
  let display_name = $state("");
  let email = $state("");
  let password = $state("");
  let submitting = $state(false);
  let error = $state<string | null>(null);
  let fieldErrors = $state<Record<string, string[]>>({});

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (submitting) return;

    submitting = true;
    error = null;
    fieldErrors = {};

    try {
      await auth.signup({ username, display_name, email, password });
    } catch (cause) {
      if (cause instanceof AuthError) {
        fieldErrors = cause.errors ?? {};
        error = cause.message;
      } else {
        error = cause instanceof Error && cause.message ? cause.message : "Couldn't create the account. Try again.";
      }
    } finally {
      submitting = false;
    }
  }
</script>

<svelte:head>
  <title>Zinq • Register</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-(--color-background-body) px-(--space-4) py-(--space-5)">
  <div class="w-full max-w-md">
    <div
      class="rounded-(--radius-2xl) border-(length:--border-width-default) border-(color:--color-border-base) bg-(--color-background-surface) p-(--space-4) shadow-(--shadow-elevation-3)"
    >
      <h1 class="text-(length:--font-size-xl) font-semibold tracking-tight text-(--color-text-base)">Sign up</h1>
      <p class="mt-(--space-05) text-(length:--font-size-sm) text-(--color-text-muted)">
        Create an account to start using Zinq
      </p>

      <form class="mt-(--space-2) flex flex-col gap-(--space-1)" onsubmit={handleSubmit}>
        <TextField
          label="Username"
          id="username"
          name="username"
          type="text"
          autocomplete="username"
          required
          errors={fieldErrors.username}
          bind:value={username}
        />

        <TextField
          label="Display name"
          id="display_name"
          name="display_name"
          type="text"
          autocomplete="name"
          required
          errors={fieldErrors.display_name}
          bind:value={display_name}
        />

        <TextField
          label="Email"
          id="email"
          name="email"
          type="email"
          autocomplete="email"
          required
          errors={fieldErrors.email}
          bind:value={email}
        />

        <TextField
          label="Password"
          id="password"
          name="password"
          type="password"
          autocomplete="new-password"
          required
          errors={fieldErrors.password}
          bind:value={password}
        />

        {#if error}
          <Alert variant="error">{error}</Alert>
        {/if}

        <Button type="submit" disabled={submitting} class="w-full">
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p class="mt-(--space-2) text-center text-(length:--font-size-sm) text-(--color-text-muted)">
        Already have an account?
        <a
          href={resolve("/login")}
          class="font-medium text-(--color-text-link) transition-colors duration-(--duration-fast) hover:text-(--color-text-link-hover)"
        >
          Sign in
        </a>
      </p>
    </div>
  </div>
</div>
