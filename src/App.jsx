import { useState } from 'react'
import './App.css'


const HomePage = () => (
  <div className="card">
    <h2>Home</h2>
    <p>Welcome to my React final project!</p>
    <p>This is a little website about me!</p>
  </div>
);

const AboutPage = () => (
  <div className="card">
    <h2>About Me</h2>
    <p>I am a college student, still figuring out what I want to be in life.</p>
    <b1>During my exploration I have found a joy for psychology and I think that is what I am going to pursue. I have been working alongside school since a very young age, but it has taught me the importance of money and the true value of it.
      This has also taught me to appreciate the time I have apart from school and work to be able to spend it with my friends!
    </b1>
  </div>
);

const ExperiencePage = () => (
  <div className="card">
    <h2>Work Experience</h2>
    <ul className="exp-list">
      <li><strong>Keyholder</strong> - GUESS Retail (Oct 2025 - Present)</li>
      <p>Here I have started to build more of a retail based experience, primarily focusing on fashion. I want to be able to move up to a higher position, and then eventually either to corporate or a luxury fashion retail store.</p>
      <li><strong>Shift Manager</strong> - Erewhon (Aug 2024 - Apr 2025)</li>
      <p>I spent 9 months working with Erewhon, learning new smoothies almost daily. I worked under the tonic bar where I learned how to make new drinks and the different benefits of organic resources such as sea moss and collagen. I stepped into a management role allowing for me to build managerial experience for myself.</p>
      <li><strong>Barista</strong> - Starbucks (Jun 2023 - Mar 2024)</li>
      <p>After spending a long time working with Lemon Shark, I realized I needed something different. Starbucks allowed for me to grow better into a role and avoid a toxic work environment, which is what Lemon Shark had consisted of.</p>
      <li><strong>Senior Shift Lead</strong> - Lemon Shark Poke (Mar 2021 - Jun 2023)</li>
      <p>Lemon Shark was my longest held position, teaching me both the basics but also allowing me to grow further into my career. I worked under a manager who would rarely assist, so the duties often fell onto me. Despite this, it taught me to grow and be able to manage.</p>
    </ul>
  </div>
);
 const Loader =()=> (
  <div className="loader-container">
    <div className="spinner"></div>
    <p>Loading Content...</p>
  </div>
 );

function App() {
  const [count, setCount] = useState(0)
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading,setIsLoading]=useState(false);

  const handlePageChange =(pageName) => {
    setIsLoading(true);

    setTimeout(()=> {
      setCurrentPage(pageName);
      setIsLoading(false);
    }, 1000);
  }

  return (
    <>
      <header className="app-header">
        <nav className="nav-links">
          <button onClick={() => handlePageChange('home')} className="nav-btn">Home</button>
          <button onClick={() => handlePageChange('about')} className="nav-btn">About</button>
          <button onClick={() => handlePageChange('experience')} className="nav-btn">Experience</button>
        </nav>
      </header>

      <main className="main-content">
        <div className="branding-container">
          <div className="pictures">
            <img 
            src= "https://cdn.inst-fs-iad-prod.inscloudgate.net/83264974-29ed-41b2-b6cc-9bb6d866bfa0?token=eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCIsImtpZCI6ImNkbiJ9.eyJyZXNvdXJjZSI6Ii84MzI2NDk3NC0yOWVkLTQxYjItYjZjYy05YmI2ZDg2NmJmYTAiLCJ0ZW5hbnQiOiJjYW52YXMiLCJpYXQiOjE3NzEwNTkwOTMsImV4cCI6MTc3MTE0NTQ5M30.rOMy_t8bFzVV9NTe03Z1X3ygRiIG-cSQ28VVXLjACLdweNctnGi9h8lngqTugo2IAo4BjXzgD9yKdYpCy-jEfQ&content_type=image%2Fpng"
           style={{width:'100px', height:'100px',borderRadius:'100%', objectFit:'cover',marginBottom:'12px'}}/>
           <img 
            src= "https://scontent-lax3-2.xx.fbcdn.net/v/t51.75761-15/474839445_17844902202404622_8271873840804899617_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=RNXRyQKVc1kQ7kNvwGQKvCW&_nc_oc=AdnWGk9izkfMJwfcVTl5wvWr_SmIpwfxg64E0-7RFj0ukpJPhbUH3JLiHymHoUJBSgEPVIzorAQ1NzWinhCYh5Iq&_nc_zt=23&_nc_ht=scontent-lax3-2.xx&_nc_gid=VPAOw0AjKA0VwgiRGiJPeA&oh=00_AftAvGskRAXw9QWOMTwQtikXI2XM-YNA92hi78-GcqrQnA&oe=69969401"
           style={{width:'100px', height:'100px',borderRadius:'100%', objectFit:'cover',marginBottom:'12px'}}/>
          </div>
          <h1>Ava Edralin</h1>
        </div>

        {isLoading ? (
          <Loader />
        ) : (
          <>
          {currentPage ==='home' && <HomePage count={count} setCount={setCount} />}
          {currentPage === 'about' && <AboutPage />}
          {currentPage === 'experience' && <ExperiencePage />}
          </>
        )}

 
        <p className="read-the-docs">Viewing the {currentPage} section</p>
      </main>
    </>
  )
}

export default App