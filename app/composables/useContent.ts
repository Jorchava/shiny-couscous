import homepage from '~/content/homepage.json'

// This composable instead of import directly because we abstract early,
// because later on becomes API call, or headless CMS
export const useContent = () => {
    const getHomepage = () => homepage
    return {
        getHomepage
    }
}