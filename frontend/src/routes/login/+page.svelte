<script lang="ts">
  import { resolve } from "$app/paths";
  import { AuthError, auth } from "$lib/auth.svelte.ts";
  import { Alert, Button, TextField } from "$lib/components/ui/index.ts";

  let username = $state("");
  let password = $state("");
  let totp = $state("");
  let showTotp = $state(false);
  let submitting = $state(false);
  let error = $state<string | null>(null);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (submitting) return;

    submitting = true;
    error = null;

    try {
      await auth.signin({
        username,
        password,
        totp: showTotp && totp.trim() ? totp.trim() : undefined,
      });
    } catch (cause) {
      if (cause instanceof AuthError && cause.requiresTotp) {
        showTotp = true;
        error = "Enter the code from your authenticator app.";
      } else {
        error = cause instanceof Error && cause.message ? cause.message : "Couldn't sign in. Try again.";
      }
    } finally {
      submitting = false;
    }
  }
</script>

<svelte:head>
  <title>Zinq • Login</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-(--color-background-body) px-(--space-4) py-(--space-5)">
  <div class="w-full max-w-md">
    <div
      class="rounded-(--radius-2xl) border-(length:--border-width-default) border-(color:--color-border-base) bg-(--color-background-surface) p-(--space-4) shadow-(--shadow-elevation-3)"
    >
      <h1 class="text-(length:--font-size-xl) font-semibold tracking-tight text-(--color-text-base)">Sign in</h1>
      <p class="mt-(--space-05) text-(length:--font-size-sm) text-(--color-text-muted)">
        Sign in to your Zinq account to continue
      </p>

      <form class="mt-(--space-2) flex flex-col gap-(--space-1)" onsubmit={handleSubmit}>
        <TextField
          label="Username"
          id="username"
          name="username"
          type="text"
          autocomplete="username"
          required
          bind:value={username}
        />

        <TextField
          label="Password"
          id="password"
          name="password"
          type="password"
          autocomplete="current-password"
          required
          bind:value={password}
        />

        {#if showTotp}
          <TextField
            label="Verification code"
            id="totp"
            name="totp"
            type="text"
            autocomplete="one-time-code"
            inputmode="numeric"
            bind:value={totp}
          />
        {/if}

        {#if error}
          <Alert variant="error">{error}</Alert>
        {/if}

        <Button type="submit" disabled={submitting} class="w-full">
          {submitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <p class="mt-(--space-2) text-center text-(length:--font-size-sm) text-(--color-text-muted)">
        Don't have an account?
        <a
          href={resolve("/register")}
          class="font-medium text-(--color-text-link) transition-colors duration-(--duration-fast) hover:text-(--color-text-link-hover)"
        >
          Sign up
        </a>
      </p>
    </div>
  </div>
</div>
