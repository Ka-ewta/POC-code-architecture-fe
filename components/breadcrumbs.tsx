import Link from 'next/link'

interface BreadcrumbsProps {
  items: {
    title: string
    link: string
  }[]
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  return (
    <div className="breadcrumbs text-sm">
      <ul>
        <li className="breadcrumb-item">
          <Link href="/">
            <i className="material-symbols-outlined">home</i>
          </Link>
        </li>
        {items.map((item, index) => (
          <li className={`breadcrumb-item ${index === items.length - 1 ? 'active' : ''}`} key={index}>
            <Link href={item.link}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Breadcrumbs
