<script setup lang="ts">
import Card from 'primevue/card'
import Tag from 'primevue/tag'
</script>

<template>
  <section class="space-y-6">
    <div>
      <Tag severity="success" value="Protected route" />
      <h1 class="mb-3 mt-4 text-4xl font-black tracking-tight">Workouts</h1>
      <p class="m-0 max-w-3xl text-lg leading-8 text-muted">
        This authenticated workspace will hold scheduled sessions, accepted adjustments and
        performed work without collapsing their histories.
      </p>
    </div>
    <Card class="border border-line shadow-none">
      <template #title>Planning loop foundation</template>
      <template #content>
        <p class="m-0 leading-7 text-muted">
          Authentication and route protection are ready. Workout persistence remains intentionally
          deferred until the live Supabase schema baseline is verified.
        </p>
      </template>
    </Card>
  </section>
</template>
