import { getReadingGuide } from './result-reading-guide'

const ReadingGuide = ({ language }) => {
  const guide = getReadingGuide(language)
  if (!guide) {
    return null
  }
  return (
    <div className='reading-guide'>
      <span className='label'>{guide.label}</span>
      <ul>
        {guide.items.map((item, index) => {
          // "Stichwort: Text" – keyword in bold, as in the PDF
          const split = item.indexOf(': ')
          return split > 0
            ? <li key={index}><strong>{item.slice(0, split + 1)}</strong> {item.slice(split + 2)}</li>
            : <li key={index}>{item}</li>
        })}
      </ul>
      <style jsx>
        {`
          .reading-guide {
            background: #f7f7f8;
            border: 1px solid var(--rdsim-border);
            border-left: 4px solid var(--rdsim-text);
            padding: 1rem 1.25rem;
            margin: 1.2rem 0 2rem;
            text-align: left;
          }
          .reading-guide .label {
            display: block;
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            margin-bottom: 0.4rem;
          }
          .reading-guide ul {
            margin: 0;
            padding-left: 1.1rem;
            color: #444;
          }
          .reading-guide li {
            margin-bottom: 0.35rem;
          }
        `}
      </style>
    </div>
  )
}

export default ReadingGuide
