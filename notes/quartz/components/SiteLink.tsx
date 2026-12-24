import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

/** Link from the notes back to the main site, which Quartz's router must not handle. */
const SiteLink: QuartzComponent = ({ displayClass }: QuartzComponentProps) => (
  <a
    href="/"
    class={classNames(displayClass, "site-link")}
    aria-label="julian garcia"
    data-router-ignore
  >
    ←<span> julian garcia</span>
  </a>
)

SiteLink.css = `
.site-link {
  font-size: 0.9rem;
  white-space: nowrap;
}

/* The phone header is one tight row: keep just the arrow. */
@media (max-width: 800px) {
  .site-link {
    padding: 0.5rem;
    font-size: 1.25rem;
  }

  .site-link span {
    display: none;
  }
}
`

export default (() => SiteLink) satisfies QuartzComponentConstructor
