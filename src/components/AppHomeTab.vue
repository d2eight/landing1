<script setup lang="ts">
import AppLearnMore from './AppLearnMore.vue';

const {
  description,
  number,
  numberLabel,
  cardTitle,
  cardDescription,
  chartLabel = 'Operations',
  chartBars = [40, 70, 55, 85, 65, 95],
} = defineProps<{
  description: string;
  number: string;
  numberLabel: string;
  cardTitle: string;
  cardDescription: string;
  chartLabel?: string;
  chartBars?: number[];
}>();
</script>
<template>
  <div class="tab-item flex-box-between">
    <div class="tab-item-image">
      <img src="../assets/homeTabImage.png" alt="Building" />
      <div class="chart-card blurred-default">
        <span class="chart-label flex-box-default">{{ chartLabel }}</span>
        <ul class="chart-bars flex-box-default">
          <li
            v-for="(bar, index) in chartBars"
            :key="index"
            :style="{ height: `${bar}%` }"
          />
        </ul>
      </div>
    </div>
    <div class="flex-box-col-between tab-item-center">
      <span class="uppercase-title">
        <slot />
      </span>
      <div class="tab-item-center-bottom">
        <AppLearnMore>
          {{ description }}
        </AppLearnMore>
        <slot name="nav" />
      </div>
    </div>
    <div class="tab-item-right flex-box-col-between">
      <div class="num-block">
        <span class="number-title">{{ number }}</span>
        <span class="description">{{ numberLabel }}</span>
      </div>
      <div class="default-card flex-box-col">
        <span class="small-title">{{ cardTitle }}</span>
        <p class="description">
          {{ cardDescription }}
        </p>
      </div>
    </div>
  </div>
</template>
<style scoped>
.tab-item-right {
  max-width: 380px;
  justify-content: space-between;
  align-items: flex-start;
}

.tab-item-center {
  align-items: flex-start;
  padding: 72px 0 0 0;
}

.tab-item-center-bottom {
  padding-left: 90px;
}

.tab-item-center .learn-more {
  margin-bottom: 60px;
}

.tab-item-right {
  padding: 60px 0 40px 0;
}

.tab-item-right .num-block {
  max-width: 140px;
}

.tab-item-right .default-card {
  align-items: flex-start;
  gap: 25px;
}

.tab-item-image {
  position: relative;
}

.tab-item img {
  display: block;
  border-radius: 30px;
}

.chart-card {
  position: absolute;
  right: -90px;
  bottom: 60px;
  width: 140px;
  padding: 20px;
  border: 1px solid #ffffff1a;
  border-radius: 20px;
}

.chart-label {
  gap: 8px;
  margin-bottom: 20px;
  font-size: 14px;
}

.chart-label::before {
  content: '';
  width: 4px;
  height: 4px;
  border-radius: 100px;
  background: #ffffff;
}

.chart-bars {
  align-items: flex-end;
  justify-content: space-between;
  height: 80px;
}

.chart-bars li {
  width: 8px;
  border-radius: 100px;
  background: linear-gradient(#ffffff, #ffffff1a);
}

.uppercase-title {
  max-width: 280px;
}

@media (max-width: 1200px) {
  .tab-item {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
  }
  .tab-item-center {
    padding-top: 0;
  }
  .tab-item-center-bottom {
    padding-left: 0;
  }
  .tab-item-right {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: center;
    gap: 60px;
    max-width: none;
    padding: 0;
  }
  .chart-card {
    right: 20px;
    bottom: 20px;
  }
}

@media (max-width: 992px) {
  .tab-item {
    grid-template-columns: 1fr;
  }
  .tab-item-center .uppercase-title {
    margin-bottom: 40px;
  }
  .tab-item-center .learn-more {
    margin-bottom: 40px;
  }
}

@media (max-width: 768px) {
  .tab-item-right {
    flex-direction: column;
    align-items: flex-start;
    gap: 40px;
  }
}
</style>
