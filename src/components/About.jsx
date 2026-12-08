import React from 'react';
import { Heart, Leaf, Coffee } from 'lucide-react';

const img = 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1500&q=85';

export default function About() {
  return (
    <>  
      <section
        className="page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(29,43,31,.78), rgba(29,43,31,.2)), url(${img})`
        }}
      >
        <div>
          <span className="eyebrow light">
            <span /> OUR STORY, YOUR PLACE
          </span>
          <h1>
            Made with heart.<br />
            <em>Shared with you.</em>
          </h1>
        </div>
      </section>
      <section className="story-section section-pad">
        <div className="story-copy">
          <h2>
            A small idea.<br />
            <em>A whole lot of heart.</em>
          </h2>
          <p>Bloom began with one simple thought: everyday moments deserve to feel special. In 2019,
            we opened our doors with a coffee machine, a tiny oven, and a big dream of building a
            neighbourhood gathering place.</p>
          <p>Today, we’re still guided by the same things — good coffee, honest food, familiar faces,
            and the joy of making someone’s day a little brighter.</p>
        </div>

        <div className="story-photo">
          <img src={img} alt="The inviting Bloom Café space" />
        </div>
      </section>
      <section className="about-values section-pad">
        <div className="about-value-grid">
          <article>
            <Coffee />
            <h3>Made with intention</h3>
            <p>
              Every cup is prepared with care, using beans we love and recipes we’ve taken time to
              get right.
            </p>
          </article>

          <article>
            <Leaf />
            <h3>Rooted in good</h3>
            <p>
              We work with local makers and choose fresh ingredients whenever we can. Better
              choices, one small step at a time.
            </p>
          </article>

          <article>
            <Heart />
            <h3>People over everything</h3>
            <p>
              We remember regular orders, celebrate little wins, and believe everyone deserves to
              feel welcome.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}