import type { Preview } from '@storybook/angular';
import { provideAnimations } from '@angular/platform-browser/animations';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
  },
  decorators: [
    (story) => {
      const storyFn = story();
      return {
        ...storyFn,
        applicationConfig: {
          providers: [provideAnimations()],
        },
      };
    },
  ],
};

export default preview;

