import type { StorybookConfig } from '@storybook/react-webpack5';
import customWebpackConfig from './webpack.config';

const config: StorybookConfig = {
  stories: ['../../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-essentials', '@storybook/addon-interactions'],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  core: {
    disableTelemetry: true,
  },
  docs: {
    autodocs: 'tag',
  },
  webpackFinal: async (config) => customWebpackConfig({ config }),
};

export default config;
