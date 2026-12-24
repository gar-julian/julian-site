import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import SiteLink from "./quartz/components/SiteLink"

const config = await loadQuartzConfig()
export default config

// Put a link back to the main site at the top of the left sidebar on every page.
const base = await loadQuartzLayout()
export const layout = await loadQuartzLayout({
  defaults: { left: [SiteLink(), ...(base.defaults.left ?? [])] },
})
