import Summary from './Summary'
import Domain from './Domain'
import ReadingGuide from './ReadingGuide'

const Resume = ({ data, width, language }) => (
  <div>
    {data && <Summary data={data} yDomainRange={[24, 120]} chartWidth={width} />}
    {data && <ReadingGuide language={language} />}
    {data && data.map((domain, index) => <Domain data={domain} key={index} chartWidth={width} />)}
  </div>
)

export default Resume
