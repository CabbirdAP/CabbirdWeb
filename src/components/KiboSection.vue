<script setup>
import { asset, kibo, links } from '../data/site.js'
</script>

<template>
  <section class="wrap kibo-wrap" id="kibo">
    <div class="kibo-banner">
      <div class="kibo-logo-box" aria-hidden="true">
        <img :src="asset('kibo-logo.png')" alt="" width="88" height="88" />
      </div>

      <div class="kibo-body">
        <div class="kibo-head">
          <h2 class="kibo-title">{{ kibo.title }}</h2>
        </div>
        <p class="kibo-sub">{{ kibo.sub }}</p>
        <ul class="kibo-tags">
          <li v-for="item in kibo.highlights" :key="item">{{ item }}</li>
        </ul>
      </div>

      <div class="kibo-actions">
        <a
          class="btn btn-primary"
          :href="links.kiboReleases"
          target="_blank"
          rel="noreferrer"
        >
          {{ kibo.primaryLabel }}
        </a>
        <a
          class="btn"
          :href="links.kiboRepo"
          target="_blank"
          rel="noreferrer"
        >
          {{ kibo.secondaryLabel }}
        </a>
      </div>
    </div>
  </section>
</template>
