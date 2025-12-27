import Navbar from '@/components/Navbar'
import HeroSignup from '@/components/HeroSignup'
import InstagramReels from '@/components/InstagramReels'

export default function Home() {
  const newsItems = [
    {
      title: 'New Single "Rising Sun" Out Today',
      content: 'Our latest single "Rising Sun" is out today. You can listen to it on Spotify, Apple Music, or watch the music video on YouTube. If you enjoy it, please let us know by leaving a comment or sharing it...',
      link: '#'
    },
    {
      title: 'Upcoming Tour Dates Announced',
      content: 'We\'re excited to announce our upcoming tour dates for 2024. We\'ll be playing shows across the country, starting in March. Tickets go on sale this Friday...',
      link: '#'
    },
    {
      title: 'Recording New Album',
      content: 'We\'re back in the studio working on our new album. It\'s been an incredible journey so far, and we can\'t wait to share what we\'ve been creating...',
      link: '#'
    }
  ]

  const shows = [
    {
      date: 'March 15, 2024',
      venue: 'The Fillmore',
      location: 'San Francisco, CA',
      link: '#'
    },
    {
      date: 'March 22, 2024',
      venue: 'House of Blues',
      location: 'Los Angeles, CA',
      link: '#'
    },
    {
      date: 'April 5, 2024',
      venue: 'The Roxy',
      location: 'New York, NY',
      link: '#'
    }
  ]

  return (
    <main>
      <Navbar />
      
      {/* Hero Section with Signup */}
      <section id="home" className="hero">
        <div className="hero-content">
          <HeroSignup />
        </div>
      </section>

      {/* Featured Single */}
      <section className="featured-single">
        <h3>New Single & Video</h3>
        <h2>Rising Sun</h2>
        <p style={{ color: 'var(--text-gray)', marginBottom: '1rem' }}>Out Now</p>
        <div className="featured-links">
          <a href="#">Listen</a>
          <a href="#">Watch</a>
          <a href="#">Get the Art Print</a>
          <a href="#">Learn the Guitar Tab</a>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="news-section">
        <div className="container">
          <h2>Latest News</h2>
          <div className="news-grid">
            {newsItems.map((item, index) => (
              <article key={index} className="news-item">
                <h3>{item.title}</h3>
                <p>{item.content}</p>
                <a href={item.link} className="read-more">Read more</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Reels Section */}
      <InstagramReels />

      {/* Shows Section */}
      <section id="shows" className="shows-section">
        <div className="container">
          <h2>Upcoming Shows</h2>
          <div className="shows-list">
            {shows.map((show, index) => (
              <div key={index} className="show-item">
                <div>
                  <div className="show-date">{show.date}</div>
                  <div className="show-venue">{show.venue}</div>
                  <div className="show-location">{show.location}</div>
                </div>
                <a href={show.link} className="show-link">Tickets</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            <a href="#news">News</a>
            <span>|</span>
            <a href="#shows">Shows</a>
            <span>|</span>
            <a href="#music">Music</a>
            <span>|</span>
            <a href="#contact">Contact</a>
          </div>
          <p>&copy; 2024 The Band Horizon. All Rights Reserved.</p>
        </div>
      </footer>
    </main>
  )
}
