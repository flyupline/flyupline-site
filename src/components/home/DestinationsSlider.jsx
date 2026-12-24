import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'
import { IconArrowRight } from '../ui/Icons.jsx'

const destinations = [
  { name: 'Canada', img: '/assets/img/home2/destination-card2-canada.jpg' },
  { name: 'Egypt', img: '/assets/img/home2/destination-card-egypt.jpg' },
  { name: 'USA', img: '/assets/img/home2/destination-card-new-york.jpg' },
  { name: 'France', img: '/assets/img/home2/destination-card-france.jpg' },
  { name: 'Saudi Arabia', img: '/assets/img/home2/destination-card-saudi-arabia.jpg' },
  { name: 'Brazil', img: '/assets/img/home2/destination-card-brazil.jpg' },
  { name: 'Spain', img: '/assets/img/home2/destination-card-spain.jpg' },
  { name: 'Mexico', img: '/assets/img/home2/destination-card-mexico.jpg' },
  { name: 'Australia', img: '/assets/img/home2/destination-card2-img7.jpg' },
  { name: 'United Kingdom', img: '/assets/img/home2/destination-card2-united-kingdom.jpg' },
  { name: 'United Arab Emirates', img: '/assets/img/home2/destination-card2-united-arab-emirates.jpg' },
  { name: 'Greece', img: '/assets/img/home2/destination-card-greece.jpg' },
]

function DestinationSet({ hidden = false }) {
  return (
    <ul className="sk-dest-set" aria-hidden={hidden || undefined}>
      {destinations.map(({ name, img }) => (
        <li key={name}>
          <Link
            to={`/flight-booking?to=${encodeURIComponent(name)}`}
            className="sk-dest"
            tabIndex={hidden ? -1 : undefined}
            aria-label={`Request a quote for flights to ${name}`}
          >
            <img src={img} alt="" loading="lazy" />
            <span className="sk-dest-name">{name}</span>
            <span className="sk-dest-go"><IconArrowRight /></span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function DestinationsSlider() {
  return (
    <section className="sk-section sk-dest-section" aria-labelledby="dest-title">
      <div className="sk-wrap">
        <Reveal className="sk-head">
          <p className="sk-eyebrow">Trending destinations</p>
          <h2 id="dest-title" className="sk-h2">Where will you fly next?</h2>
          <p className="sk-sub">Pick a place and we start your quote with it already filled in.</p>
        </Reveal>
      </div>
      <div className="sk-marquee">
        <div className="sk-marquee-track">
          <DestinationSet />
          <DestinationSet hidden />
        </div>
      </div>
    </section>
  )
}
