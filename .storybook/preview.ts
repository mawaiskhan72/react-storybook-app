import type { Preview } from '@storybook/react'

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true, // Show the controls panel expanded by default
    },
    a11y: {
      test: 'todo'
    },
    // Enable interactions debugger
    interactions: {
      // Optional: Configure the interactions debugger
      // This enables the "Interactions" tab
      test: {
        include: ['.*'],
      },
    },
  },
};

export default preview;