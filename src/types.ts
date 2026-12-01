import type { Component } from 'vue';

export type TabItem = {
  id: string;
  component: Component;
  navItem: Component;
};
