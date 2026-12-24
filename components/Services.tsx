import Image from 'next/image'
import type { CSSProperties } from 'react'
import FlowVideo from '@/components/FlowVideo'

const services = [
  {
    num: '01',
    title: 'Brand Identity',
    capabilities: ['Logo & Visual Identity', 'Brand Guidelines', 'Typography Systems', 'Color Strategy', 'Brand Voice & Messaging'],
    img: '/projects/services/brand-board.jpg',
  },
  {
    num: '02',
    title: 'Web Design',
    capabilities: ['Responsive Design', 'Clean UI Layout', 'Fast Loading Speed', 'Conversion Focused Design', 'Cross-Browser Compatibility'],
    img: '/projects/services/web-midnight.jpg',
  },
  {
    num: '03',
    title: 'UI/UX Design',
    capabilities: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Interaction Design'],
    img: '/tirra-app-dark-1.jpg',
  },
  {
    num: '04',
    title: 'Motion & Animation',
    capabilities: ['Brand Films', 'Micro-interactions', 'Scroll Animation', 'Motion Graphics', 'Video Production'],
    img: '/projects/services/columns-poster.jpg',
    film: '/projects/services/columns-light.mp4',
  },
  {
    num: '05',
    title: 'Digital Strategy',
    capabilities: ['Audience Research', 'Brand Positioning', 'Content Strategy', 'Growth Roadmap', 'Market Analysis'],
    img: '/projects/canann/merch-notebook.jpg',
  },
  {
    num: '06',
    title: 'eCommerce Design',
    capabilities: ['Shopify Design', 'Product UX', 'Checkout Optimisation', 'Conversion Strategy', 'Performance Design'],
    img: '/projects/services/shop-v2.jpg',
  },
]

export default function Services() {
  return (
    <section id="services">
      <div className="svc-ticker-wrap">
        <div className="svc-ticker-track">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="svc-ticker-item">
              <span className="svc-ticker-star">*</span> OUR SERVICES
            </span>
          ))}
        </div>
      </div>
      <div className="svc-list">
        {services.map((s, i) => (
          <div key={s.num} className="svc-row" style={{ '--i': i } as CSSProperties}>
            <div className="svc-row-left">
              <span className="svc-row-num">({s.num})</span>
              <h3 className="svc-row-title">{s.title}</h3>
            </div>
            <ul className="svc-row-caps">
              {s.capabilities.map((cap) => (
                <li key={cap}>{cap}</li>
              ))}
            </ul>
            <div className="svc-row-img">
              {s.film
                ? <FlowVideo compact src={s.film} poster={s.img} width={1600} height={1000} label="Itona columns rising and falling" />
                : <Image src={s.img} alt="" width={1600} height={1000} quality={90} sizes="(max-width: 768px) 100vw, 62vw" />}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
