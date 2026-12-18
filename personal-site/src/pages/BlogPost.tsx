import { useTranslation } from 'react-i18next'
import { formatDate, type Post } from '../posts'

function BlogPost({ post }: { post: Post }) {
  const { i18n } = useTranslation()

  return (
    <article className="post">
      <h1>{post.title}</h1>
      <time className="muted" dateTime={post.date}>
        {formatDate(post.date, i18n.language)}
      </time>
      {/* Safe: the HTML comes from our own Markdown files at build time. */}
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  )
}

export default BlogPost
