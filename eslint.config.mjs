import nextVitals from 'eslint-config-next/core-web-vitals'

// Перенос бывшего .eslintrc.json ("extends": "next/core-web-vitals") на flat config ESLint 9.
const eslintConfig = [
	...nextVitals,
	{
		ignores: ['.next/**', 'out/**', 'build/**', 'node_modules/**', 'next-env.d.ts']
	}
]

export default eslintConfig
