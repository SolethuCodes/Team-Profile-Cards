import './ProfileCard.css'
import ProfileCard from './ProfileCard'
import John from './assets/John.jpeg'
import James from './assets/James.jpeg'


function App() {
  

  return (
    <>
    <ProfileCard  name="Brian" title="CEO" image={John} bio="John Muninga is the CEO of Adapt IT, where he leads the company's vision, strategy, and growth initiatives. With over 20 years of experience in the tech industry, John is known for his innovative thinking, strong leadership, and commitment to excellence. Under his guidance, Adapt IT has expanded its reach, launched groundbreaking products, and built a reputation for delivering high-impact solutions. John is passionate about empowering teams, driving digital transformation, and creating long-term value for stakeholders."/>
    <ProfileCard name="James" title="CTO" image={James} bio="James Xulu is the Chief Technology Officer at Adapt IT, where he oversees the company’s technology strategy, product architecture, and innovation roadmap. With a background in software engineering and over 10 years in the tech industry, James is passionate about building scalable systems, leading high-performing dev teams, and driving digital transformation. His forward-thinking approach ensures that Adapt IT stays ahead in a rapidly evolving tech landscape."/>
    </>
  )
}

export default App
