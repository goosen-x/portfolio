import Image from 'next/image'
import { cn } from '@/lib/utils'

type Props = {
	src: string
	alt: string
	size?: 'sm' | 'lg' | 'xl'
	className?: string
}

export function ProjectLogo({ src, alt, size = 'sm', className }: Props) {
	const px = size === 'sm' ? 40 : size === 'lg' ? 64 : 96
	return (
		<Image
			src={src}
			alt={alt}
			width={px}
			height={px}
			sizes={`${px}px`}
			unoptimized={src.endsWith('.svg')}
			className={cn('shrink-0 object-contain', size === 'sm' ? 'size-10 rounded-lg' : size === 'lg' ? 'size-12 rounded-xl sm:size-16' : 'size-16 rounded-2xl sm:size-20', className)}
		/>
	)
}
