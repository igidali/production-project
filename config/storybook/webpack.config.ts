import path from 'path';
import webpack, { DefinePlugin, RuleSetRule } from 'webpack';
import { buildCssLoader } from '../build/loaders/build-css-loader';
import { BuildPaths } from '../build/types/config';

function isCssRule(rule: RuleSetRule) {
  if (!rule || typeof rule !== 'object') {
    return false;
  }

  if (rule.test && /\.css|\.s[ac]ss|\.sass/.test(String(rule.test))) {
    return true;
  }

  const use = rule.use;
  const loaders = Array.isArray(use) ? use : use ? [use] : [];

  return loaders.some((loader) => {
    const loaderName = typeof loader === 'string' ? loader : loader && typeof loader === 'object' ? String((loader as { loader?: string }).loader) : '';
    return /style-loader|css-loader|sass-loader|postcss-loader/.test(loaderName);
  });
}

export default ({ config }: { config: webpack.Configuration }) => {
  const paths: BuildPaths = {
    build: '',
    html: '',
    entry: '',
    src: path.resolve(__dirname, '..', '..', 'src'),
  };
  config!.resolve!.modules = [paths.src, 'node_modules'];
  config!.resolve!.extensions!.push('.ts', '.tsx');
  config!.resolve!.preferAbsolute = true;
  config!.resolve!.mainFiles = ['index'];

  // eslint-disable-next-line no-param-reassign
  config!.module!.rules = config.module!.rules!.map((rule: RuleSetRule) => {
    if (/svg/.test(String(rule.test))) {
      return { ...rule, exclude: /\.svg$/i };
    }

    return rule;
  }).filter((rule) => !isCssRule(rule as RuleSetRule));

  config!.module!.rules.push({
    test: /\.svg$/,
    use: ['@svgr/webpack'],
  });
  config!.module!.rules.push(buildCssLoader(true));
  config!.module!.rules.push({
    test: /\.css$/i,
    use: ['style-loader', 'css-loader'],
  });

  config!.plugins!.push(
    new DefinePlugin({
      __IS_DEV__: JSON.stringify(true),
      __API__: JSON.stringify(''),
      __PROJECT__: JSON.stringify('storybook'),
    }),
  );

  return config;
};
