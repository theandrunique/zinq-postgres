<script lang="ts">
  import { cva, type VariantProps } from "class-variance-authority";
  import { CircleAlert, CircleCheck, Info, TriangleAlert } from "@lucide/svelte";
  import type { Component, Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { cn } from "$lib/utils";

  const alertVariants = cva(
    [
      "flex items-start gap-(--alert-gap)",
      "rounded-(--alert-radius) border-(length:--alert-border-width)",
      "px-(--alert-padding-x) py-(--alert-padding-y)",
      "text-(length:--alert-font-size)",
    ],
    {
      variants: {
        variant: {
          error: "border-(color:--alert-border-error) bg-(--alert-background-error) text-(--alert-text-error)",
          warning: "border-(color:--alert-border-warn) bg-(--alert-background-warn) text-(--alert-text-warn)",
          info: "border-(color:--alert-border-info) bg-(--alert-background-info) text-(--alert-text-info)",
          success: "border-(color:--alert-border-success) bg-(--alert-background-success) text-(--alert-text-success)",
        },
      },
      defaultVariants: { variant: "error" },
    },
  );

  type Variant = NonNullable<VariantProps<typeof alertVariants>["variant"]>;

  const icons: Record<Variant, Component> = {
    error: CircleAlert,
    warning: TriangleAlert,
    info: Info,
    success: CircleCheck,
  };

  const roles: Record<Variant, "alert" | "status"> = {
    error: "alert",
    warning: "alert",
    info: "status",
    success: "status",
  };

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "role"> & {
    variant?: Variant;
    title?: string;
    role?: "alert" | "status" | "none" | (string & {});
    class?: string;
    children?: Snippet;
  };

  let { variant = "error", title, role, class: className = "", children, ...rest }: Props = $props();

  let classes = $derived(cn(alertVariants({ variant }), className));
  let Icon = $derived(icons[variant]);
</script>

<div class={classes} role={role ?? roles[variant]} {...rest}>
  <Icon class="mt-px size-(--alert-icon-size) shrink-0" aria-hidden="true" />
  <div class="flex min-w-0 flex-col gap-(--alert-gap-content)">
    {#if title}
      <p class="font-(weight:--alert-title-font-weight)">{title}</p>
    {/if}
    {#if children}
      <div>{@render children()}</div>
    {/if}
  </div>
</div>
