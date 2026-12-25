// @ts-check
import { site } from './site.mjs'
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site,
	integrations: [
		starlight({
			title: 'Synced Flow',
			description:
				'Public documentation for Synced Flow, the AI-friendly fluid CSS design system.',
			favicon: '/favicon.svg',
			logo: {
				src: './src/assets/synced-flow-mark.svg',
				alt: 'Synced Flow',
			},
			components: {
				Footer: './src/components/ProjectFooter.astro',
				SocialIcons: './src/components/SocialIcons.astro',
			},
			customCss: ['./src/styles/synced-flow-brand.css'],
			social: [
				{
					icon: 'external',
					label: 'Main website',
					href: 'https://syncedflow.dev',
				},
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/SyncedCo/synced-flow',
				},
			],
			sidebar: [
				{
					label: 'Start',
					items: [
						{ label: 'Overview', slug: 'start/overview' },
						{ label: 'Quick start', slug: 'start/quick-start' },
					],
				},
				{
					label: 'Core concepts',
					items: [
						{ label: 'Why Synced Flow', slug: 'concepts/why-synced-flow' },
						{ label: 'Tokens', slug: 'concepts/tokens' },
						{ label: 'System primitives', slug: 'concepts/system-primitives' },
						{ label: 'Base styling decisions', slug: 'concepts/base-styling' },
						{ label: 'CSS API contract', slug: 'concepts/api-contract' },
					],
				},
				{
					label: 'Build with Synced Flow',
					items: [
						{ label: 'Build a site walkthrough', slug: 'build/build-a-site-walkthrough' },
						{ label: 'Website patterns', slug: 'build/website-patterns' },
						{ label: 'Native components', slug: 'build/native-components' },
						{ label: 'Interaction patterns', slug: 'build/interaction-patterns' },
						{ label: 'Recipes', slug: 'build/recipes' },
						{ label: 'Project examples', slug: 'build/project-examples' },
						{ label: 'Presets', slug: 'build/presets' },
					],
				},
				{
					label: 'Integrations',
					items: [
						{ label: 'Next.js', slug: 'integrations/next' },
						{ label: 'Astro', slug: 'integrations/astro' },
						{ label: 'Vite', slug: 'integrations/vite' },
						{ label: 'WordPress', slug: 'integrations/wordpress' },
						{ label: 'Plain HTML', slug: 'integrations/plain-html' },
					],
				},
				{
					label: 'AI agents',
					items: [
						{ label: 'AI usage', slug: 'agents/ai-usage' },
						{ label: 'AI documentation roadmap', slug: 'agents/ai-documentation-roadmap' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'CLI reference', slug: 'reference/cli-reference' },
						{ label: 'Config reference', slug: 'reference/config-reference' },
						{ label: 'CSS optimisation', slug: 'reference/css-optimisation' },
						{ label: 'Migration from Tailwind', slug: 'reference/migration-from-tailwind' },
						{ label: 'Tailwind comparison', slug: 'reference/tailwind-comparison' },
						{ label: 'Accessibility CSS', slug: 'reference/accessibility-css' },
						{ label: 'Release readiness', slug: 'reference/release-readiness' },
						{ label: 'Changelog', slug: 'reference/changelog' },
						{ label: 'Open source project files', slug: 'reference/open-source-project-files' },
					],
				},
			],
		}),
	],
});
