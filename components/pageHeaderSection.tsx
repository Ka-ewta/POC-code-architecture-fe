import Breadcrumbs from './breadcrumbs'

interface PageHeaderSectionProps {
  items: {
    title: string
    link: string
  }[]
  title: string | React.ReactNode
}

const PageHeaderSection = ({ items, title }: PageHeaderSectionProps) => {
  return (
    <div className="page-header">
      <Breadcrumbs items={items} />
      <div className="page-group-header">
        <div className="page-title w-full">
          <span className="page-title-label w-full">{title}</span>
        </div>
      </div>
    </div>
  )
}

export default PageHeaderSection
