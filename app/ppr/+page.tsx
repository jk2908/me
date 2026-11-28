import { Suspense } from 'react'

import type { Route } from '@jk2908/solas'
import { Link } from '@jk2908/solas/router'
import { dynamic } from '@jk2908/solas/server'

export const prerender = 'ppr'

export const metadata = {
	title: 'PPR test',
} satisfies Route.Metadata

const BUILD_TIME = Date.now()

export default function Page() {
	return (
		<article>
			<h1 className="heading semibold">PPR test</h1>

			<p className="mt-4" data-testid="ppr-build-time">
				Build time: {BUILD_TIME}
			</p>

			<Suspense
				fallback={
					<p className="mt-4" data-testid="ppr-fallback">
						Resolving dynamic content...
					</p>
				}>
				<Dynamic />
			</Suspense>

			<p className="mt-4">
				<Link href="/">Home</Link>
			</p>
		</article>
	)
}

async function Dynamic() {
	await dynamic()
	await new Promise(resolve => setTimeout(resolve, 600))

	return (
		<p className="mt-4" data-testid="ppr-dynamic">
			Dynamic at {Date.now()}
		</p>
	)
}
