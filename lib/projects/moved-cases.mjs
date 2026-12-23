/**
 * Русские кейсы, у которых есть такая же страница на gooselabs.ru/cases.
 * На портфолио они дублировались, и Google не брал в индекс ни одну из них.
 * Английских версий у Goose Labs нет, поэтому /en/projects/* остаются здесь.
 */
export const MOVED_CASES = [
	'mba',
	'komponenta',
	'digitalDyatel',
	'autozorro',
	'rentmetal',
	'businessPartner'
]

/** @param {string} slug @param {string} locale */
export const isMovedCase = (slug, locale) =>
	locale === 'ru' && MOVED_CASES.includes(slug)

/** @param {string} slug @param {string} locale */
export const projectHref = (slug, locale) =>
	isMovedCase(slug, locale)
		? `https://gooselabs.ru/cases/${slug}`
		: `/${locale}/projects/${slug}`
