import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../../../packages/ui/src/components/**/*.stories.@(ts|tsx)',
    '../../../packages/ui/src/layout/**/*.stories.@(ts|tsx)',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  addons: ['@storybook/addon-essentials'],
  viteFinal: async (config) => {
    config.build = config.build ?? {};
    config.build.rollupOptions = config.build.rollupOptions ?? {};
    const originalOnwarn = config.build.rollupOptions.onwarn;
    config.build.rollupOptions.onwarn = (warning, defaultWarn) => {
      // Suppress Rollup warnings about "use client" directives — they are required
      // for Next.js App Router compatibility and are intentionally present in all
      // interactive components. Rollup does not understand RSC directives and emits
      // MODULE_LEVEL_DIRECTIVE + a secondary SOURCEMAP_ERROR when it can't trace
      // the directive position back through the sourcemap.
      if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return;
      if (
        warning.code === 'SOURCEMAP_ERROR' &&
        warning.message?.includes("Can't resolve original location")
      )
        return;
      if (originalOnwarn) originalOnwarn(warning, defaultWarn);
      else defaultWarn(warning);
    };
    return config;
  },
};

export default config;
