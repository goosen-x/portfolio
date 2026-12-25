import createNextIntlPlugin from 'next-intl/plugin'
import { MOVED_CASES, projectHref } from './lib/projects/moved-cases.mjs'

/** @type {import('next').NextConfig} */
const withNextIntl = createNextIntlPlugin()

const nextConfig = {
	output: 'standalone',
	// Картинки едут в образ отдельным слоем (Dockerfile). Без этого страница проекта, которая читает их размеры
	// при сборке, клала бы вторую копию всей папки рядом с сервером, и её скачивали бы на каждой выкладке
	outputFileTracingExcludes: { '/**': ['./public/**/*'] },
	// В GitHub Actions типы проверяет соседнее задание
	typescript: { ignoreBuildErrors: process.env.SKIP_TYPE_CHECK === '1' },
	async redirects() {
		// Старые статьи блога переехали на pixeltool.pro: ведём на тот же адрес,
		// чтобы вес и ссылки ушли на статью, а не на общий список.
		const movedToPixeltool = [
			'css-flexbox-guide',
			'css-grid-layout',
			'css-variables',
			'css-container-queries',
			'css-animations'
		]
		return [
			...MOVED_CASES.map(slug => ({
				source: `/ru/projects/${slug}`,
				destination: projectHref(slug, 'ru'),
				permanent: true
			})),
			...movedToPixeltool.map(slug => ({
				source: `/:locale(en|ru)/blog/${slug}`,
				destination: `https://pixeltool.pro/blog/${slug}`,
				permanent: true
			})),
			{ source: '/:locale(en|ru)/blog/:slug', destination: '/:locale/blog', permanent: true }
		]
	},
	images: {
		remotePatterns: [
			{ protocol: 'https', hostname: 'lh3.googleusercontent.com' },
			{ protocol: 'https', hostname: 'pbs.twimg.com' },
			{ protocol: 'https', hostname: 'images.unsplash.com' },
			{ protocol: 'https', hostname: 'img.youtube.com' },
			{ protocol: 'https', hostname: 'www.codewars.com' },
			{ protocol: 'https', hostname: 'pixeltool.pro' }
		]
	}
}

export default withNextIntl(nextConfig)
