import ProfileCard from './components/ProfileCard'
// import './App.css'

const developers = [
  {
    name: "Mmyene-abasi Useh",
    city: "Uyo",
    stack: ["React", "Javascript", "Tailwind"],
    bio: "Frontend developer passionate about building scalable ui."
  },

  {
    name: "Abasiama Asanga",
    city: "Abuja",
    stack: [" Angular", "Typescript"],
    bio: "Passionate about perfection."
  },

  {
    name: "Abasiodiong Emmanuel",
    city: "Lagos",
    stack: ["Next.js", "React"],
    bio: "Focused on performance and accessibility"
  },

  {
    name: "Utibe-abasi Nyoung",
    city: "Abuja",
    stack: ["Javascript", "Css", "React"],
    bio: "Interested in building responsive ui."
  },

  {
    name: "Uduakobong Usoro",
    city: "Kenya",
    stack: ["Typescript", "Angular", "Next.js"],
    bio: "Building enterprise web applications."
  }
];

const App = () => {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        {developers.map((dev, index) => (
          <ProfileCard key={index} {...dev}/>
        ))}
      </div>
    </>
  )
}

export default App
