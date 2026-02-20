// SSR meta rendering
// SEO control per page

export const useSeo = (seo: { title: string; description: string }) => {
    useHead({
        title: seo.title,
        meta: [
            { name: 'description', content: seo.description }
        ]
    })
}