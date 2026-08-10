<script setup lang="ts">
import Card from 'primevue/card'
import Tag from 'primevue/tag'
</script>

<template>
  <section class="space-y-6">
    <div>
      <Tag severity="success" value="Protected route" />
      <h1 class="mb-3 mt-4 text-4xl font-black tracking-tight">Program</h1>
      <p class="m-0 max-w-3xl text-lg leading-8 text-muted">
        Goals, constraints and plan revisions will live here once their verified persistence
        contracts are available.
      </p>
    </div>
    <Card class="border border-line shadow-none">
      <template #title>One source of plan truth</template>
      <template #content>
        <p class="m-0 leading-7 text-muted">
          The UI will derive calendar, chart and scientific views from the same versioned facts.
        </p>
      </template>
    </Card>
  </section>
</template>
