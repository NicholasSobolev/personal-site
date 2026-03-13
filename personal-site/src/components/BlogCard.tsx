type BlogCardProps = {
  title: string
  date: string
  excerpt: string
  href: string
  onTitleClick?: () => void
}

function BlogCard({ title, date, excerpt, href, onTitleClick }: BlogCardProps) {
  return (
    <article className="blog-card instrument-serif-regular">
      <h3 className="blog-card-title">
        <a
          className="blog-card-title-link"
          href={href}
          onClick={(event) => {
            if (!onTitleClick) {
              return
            }

            event.preventDefault()
            onTitleClick()
          }}
        >
          {title}
        </a>
      </h3>
      <p className="blog-card-date">{date}</p>
      <p className="blog-card-excerpt">{excerpt}</p>
    </article>
  )
}

export default BlogCard
