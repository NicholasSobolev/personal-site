import type { ComponentProps, MouseEvent } from 'react'
import { navigate } from '../router'

type LinkProps = ComponentProps<'a'> & { href: string }

function Link({ href, ...props }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle open-in-new-tab and friends.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    navigate(href)
  }

  return <a {...props} href={href} onClick={handleClick} />
}

export default Link
