tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
            mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
          },
          colors: {
            canvas: '#F7F9FC',
            surface: '#FFFFFF',
            borderLight: '#E5E9F0',
            primary: '#2F6FED',
            primaryHover: '#235BD4',
            darkEditor: '#161E2E',
            darkFooter: '#121826',
          },
          boxShadow: {
            card: '0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.03)',
            node: '0 4px 14px -3px rgba(15, 23, 42, 0.07), 0 1px 3px rgba(15, 23, 42, 0.04)',
            float: '0 14px 32px -8px rgba(15, 23, 42, 0.14), 0 4px 12px -4px rgba(15, 23, 42, 0.06)',
          },
        },
      },
    };
