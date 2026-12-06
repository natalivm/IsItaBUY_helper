// ESLint is here for one job TypeScript cannot do: the rules of React hooks. A missing
// effect dependency or a hook called conditionally type-checks fine and misbehaves at
// runtime. Style is left alone on purpose -- nothing else is enforced.
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

export default tseslint.config(
  { ignores: ['dist/**', 'dev-dist/**', 'node_modules/**', 'public/**', 'archive/**',
      // Not part of the site: TradingView indicators and their tooling.
      'scalp-levels/**', 'swing-levels/**'] },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { parser: tseslint.parser },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
);
