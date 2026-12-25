export type PixeltoolPost = {
	title: string
	link: string
	description: string
	pubDate: string
	image: string
}

const FEED_URL = 'https://pixeltool.pro/rss.xml'

const unescapeXml = (value: string) =>
	value
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&amp;/g, '&')

function parseItems(xml: string): PixeltoolPost[] {
	const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []

	return items.map(item => {
		const getTag = (tag: string) =>
			item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1]?.trim() ?? ''

		return {
			title: unescapeXml(getTag('title')),
			link: getTag('link'),
			description: unescapeXml(getTag('description')),
			pubDate: getTag('pubDate'),
			image: item.match(/<enclosure url="([^"]+)"/)?.[1] ?? ''
		}
	})
}

// PixelTool is where all new blog writing happens now — this project's own
// /blog is a frozen snapshot. Rather than keep it up, the homepage and blog
// listing pull PixelTool's live RSS feed and link out to the originals.
//
// Pages are built ahead of time and refreshed every 30 minutes. If the feed fails
// during a refresh we throw, so Next.js keeps serving the last good page. During
// the build there is no such page yet, so we retry and then go without posts.
export async function getPixeltoolPosts(limit = 6): Promise<PixeltoolPost[]> {
	const building = process.env.NEXT_PHASE === 'phase-production-build'

	for (let attempt = 1; ; attempt++) {
		try {
			const response = await fetch(FEED_URL, {
				next: { revalidate: 1800 },
				signal: AbortSignal.timeout(10_000)
			})
			if (!response.ok) throw new Error(`HTTP ${response.status}`)

			const posts = parseItems(await response.text())
			if (posts.length === 0) throw new Error('no posts in the feed')
			return posts.slice(0, limit)
		} catch (error) {
			console.warn('Failed to fetch PixelTool RSS feed:', error)
			if (!building) throw error
			if (attempt === 3) return []
			await new Promise(resolve => setTimeout(resolve, 2000))
		}
	}
}
