<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";
  import { fly } from "svelte/transition";
  import { cn } from "$lib/utils";
  import Input from "./Input.svelte";

  type Props = Omit<HTMLInputAttributes, "value"> & {
    label?: string;
    value?: string;
    errors?: string[] | null;
    class?: string;
    inputClass?: string;
  };

  let {
    label,
    value = $bindable(""),
    errors = null,
    id,
    class: className = "",
    inputClass = "",
    ...rest
  }: Props = $props();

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

  <Input
    {...rest}
    bind:value
    id={fieldId}
    class={inputClass}
    aria-invalid={hasErrors}
    aria-describedby={errorId ?? rest["aria-describedby"]}
  />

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
