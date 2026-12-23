import { routing } from '@/i18n/routing'
import { SITE_URL } from '@/lib/constants/site'

export function buildAlternates(
	path: string,
	locale: string,
	/** Языки, на которых страница есть на этом сайте. */
	locales: readonly string[] = routing.locales
) {
	const suffix = path === '' ? '' : path

	return {
		canonical: `${SITE_URL}/${locale}${suffix}`,
		languages: Object.fromEntries(
			locales.map(l => [l, `${SITE_URL}/${l}${suffix}`])
		)
	}
}
