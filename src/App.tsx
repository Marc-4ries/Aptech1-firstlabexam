import './App.css'
import Header from './Header'
import MemberCard from './components/MemberCard'
import Footer from './Footer'
const App = () => {
const members = [
  {
    name: "Pepe Manaloto",
    course: "BS Information Technology",
    status: "Active",
    email: "pepe.manaloto@gmail.com",
    phone: "09990202022",
    position: "Club President",
    activities: "Billiard, Book Literature, Photography"
  }
  ,
  {
    name: "Juan Prito",
    course: "BS Computer Science",
    status: "Active",
    email: "pepe.manaloto@gmail.com",
    phone: "09990202023",
    position: "Club Vice President",
    activities: "Billiard, Book Literature, Dancing"
  }
  ,
  {
    name: "Ben Malowlow",
    course: "BS Computer Science",
    status: "Active",
    email: "pepe.manaloto@gmail.com",
    phone: "09990202024",
    position: "Club Treasurer",
    activities: "Billiard, Book Literature, Singing"
  }
]
  return (
    <>
    <Header></Header>
    {members.map((member, index) => (
    <MemberCard
        key={index}
        name={member.name}
        course={member.course}
        status={member.status}
        email={member.email}
        phone={member.phone}
        position={member.position}
        activities={member.activities}/>
    ))}
    <Footer></Footer>
    </>
  )
}

export default App