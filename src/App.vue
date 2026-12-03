<script setup>
import HorrorAtmosphere from './components/HorrorAtmosphere.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import KiboSection from './components/KiboSection.vue'
import RiskNotice from './components/RiskNotice.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import PluginsSection from './components/PluginsSection.vue'
import MarketSection from './components/MarketSection.vue'
import InstallSection from './components/InstallSection.vue'
import FaqSection from './components/FaqSection.vue'
import DocsSection from './components/DocsSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { ui } from './data/site.js'
</script>

<template>
  <HorrorAtmosphere />
  <a class="skip" href="#main">{{ ui.skip }}</a>
  <SiteHeader current="home" />
  <main id="main">
    <HeroSection />
    <KiboSection />
    <RiskNotice />
    <FeaturesSection />
    <PluginsSection />
    <MarketSection />
    <InstallSection />
    <FaqSection />
    <DocsSection />
  </main>
  <SiteFooter />
</template>
