<script setup lang="ts"></script>
<template>
  <div class="app-hero-floating-cards">
    <div class="floating-card sustainable-card blurred-default">
      <span class="card-label flex-box-default">Sustainable</span>
      <svg
        class="card-chart"
        viewBox="0 0 120 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 40 C15 20, 30 15, 45 25 S75 35, 90 22 S110 8, 120 5 V50 H0 Z"
          fill="url(#chart-fill)"
        />
        <path
          d="M0 40 C15 20, 30 15, 45 25 S75 35, 90 22 S110 8, 120 5"
          stroke="#ffffff"
          stroke-width="1.5"
        />
      </svg>
    </div>
    <div class="floating-card innovation-card blurred-default num-block">
      <span class="number-title">10+</span>
      <span class="description">Through Innovation</span>
    </div>
  </div>
</template>
<style scoped>
.floating-card {
  position: absolute;
  padding: 20px;
  border: 1px solid #ffffff1a;
  border-radius: 20px;
}
.sustainable-card {
  top: 52%;
  left: 50%;
  width: 115px;
}
.innovation-card {
  right: 11%;
  bottom: 11%;
  width: 95px;
}
.card-label {
  gap: 8px;
  margin-bottom: 15px;
  font-size: 14px;
}
.card-label::before {
  content: '';
  width: 4px;
  height: 4px;
  border-radius: 100px;
  background: #ffffff;
}
.card-chart {
  display: block;
  width: 100%;
}
.innovation-card .number-title {
  font-size: 32px;
}
.innovation-card .description {
  font-size: 14px;
}
@media (max-width: 992px) {
  .floating-card {
    display: none;
  }
}
</style>
