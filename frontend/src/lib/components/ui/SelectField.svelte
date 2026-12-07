<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { fly } from "svelte/transition";
  import { cn } from "$lib/utils";
  import Select from "./Select/SelectRoot.svelte";

  type Props = Omit<ComponentProps<typeof Select>, "invalid" | "describedBy" | "class"> & {
    label?: string;
    errors?: string[] | null;
    class?: string;
  };

  let { label, value = $bindable(), errors = null, id, class: className = "", ...rest }: Props = $props();

  const autoId = $props.id();
  let fieldId = $derived(id ?? autoId);
  let hasErrors = $derived(Boolean(errors?.length));
  let errorId = $derived(hasErrors ? `${fieldId}-error` : undefined);
</script>

<div class={cn("flex flex-col gap-(--field-gap)", className)}>
  {#if label}
    <label
      for={fieldId}
      class="text-(length:--field-label-font-size) font-(weight:--field-label-font-weight) text-(--field-label-color) select-none"
    >
      {label}
    </label>
  {/if}

  <Select {...rest} bind:value id={fieldId} invalid={hasErrors} describedBy={errorId} />

  {#if hasErrors}
    <div id={errorId} role="alert" class="flex flex-col gap-(--field-error-gap)" in:fly={{ y: -5, duration: 200 }}>
      {#each errors ?? [] as message, index (index)}
        <p
          class="text-(length:--field-error-font-size) font-(weight:--field-error-font-weight) text-(--field-error-color)"
        >
          {message}
        </p>
      {/each}
    </div>
  {/if}
</div>
