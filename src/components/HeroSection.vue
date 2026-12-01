<script setup>
import { asset, downloads, meta } from '../data/site.js'
</script>

<template>
  <section class="hero" id="top">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="wrap hero-inner">
      <div class="hero-text">
        <h1>{{ meta.name }} <span v-if="meta.cnName" class="grad">{{ meta.cnName }}</span></h1>
        <p class="tagline">{{ meta.tagline }}</p>
        <blockquote v-if="meta.shoutout" class="hero-quote">
          <p class="hero-quote-text">{{ meta.shoutout.quote }}</p>
          <footer class="hero-quote-by"><cite>{{ meta.shoutout.by }}</cite></footer>
        </blockquote>

        <div class="cta">
          <a
            v-for="item in downloads"
            :key="item.key"
            class="btn"
            :class="item.key === 'github' ? 'btn-primary' : ''"
            :href="item.href"
            target="_blank"
            rel="noreferrer"
            :title="item.note"
          >
            {{ item.label }}
          </a>
        </div>
      </div>

      <div class="hero-art" aria-hidden="true">
        <img :src="asset('logo.png')" alt="" width="360" height="360" />
      </div>
    </div>
  </section>
</template>
