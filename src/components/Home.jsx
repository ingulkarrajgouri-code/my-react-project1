import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';

const photos = {
  hero: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1800&q=85',
  latte: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
  pastry: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  cake: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  cold: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85',
  interior: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
  beans: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=85',
  brunch: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85'
};

const menu = [
  { name: 'Honey Oat Latte', type: 'SIGNATURE COFFEE', price: '₹220', img: photos.latte },
  { name: 'Butter Croissant', type: 'FROM OUR OVEN', price: '₹160', img: photos.pastry },
  { name: 'Cloud Nine Cake', type: 'SWEET LITTLE THING', price: '₹280', img: photos.cake },
  { name: 'Brown Sugar Cold Brew', type: 'CHILLED & CHILL', price: '₹240', img: photos.cold }
];

export default function Home() {
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(27,39,28,.76), rgba(27,39,28,.12)), url(${photos.hero})`
        }}
      >
        <div className="hero-content">
          <h1>
            Life is better<br />with a little <em>brew.</em>
          </h1>
          <div className="hero-actions">
            <a className="btn btn-cream" href="#menu">Explore our menu <ArrowRight size={17} /></a>
          </div>
        </div>

      </section>
      <section className="welcome section-pad" id="welcome">
        <div className="welcome-image">
          <img src={photos.interior} alt="Warm and welcoming café interior" />
        </div>

        <div className="welcome-copy">
          <h2>Not just coffee.<br /><em>A feeling.</em></h2>
          <p>
            Bloom is your everyday escape. A place for first dates, long chats, solo chapters,
            and one-more-cup kind of mornings. We keep things simple: good ingredients, good energy,
            and a seat saved for you.
          </p>
        </div>
      </section>
      <section className="menu-section section-pad" id="menu">
        <div className="section-heading">
          <div>
            <h2>Your new <em>usual.</em></h2>
          </div>
        </div>

        <div className="menu-grid">
          {menu.map((item) => (
            <article className="menu-card" key={item.name}>
              <div className="menu-photo">
                <img src={item.img} alt={item.name}/>
                <span className="menu-price">{item.price}</span>
              </div>
              <div className="menu-card-copy">
                <h3>{item.name}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="center-link">
          <Link className="btn btn-dark" to="/contact">Ask about today’s specials <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}