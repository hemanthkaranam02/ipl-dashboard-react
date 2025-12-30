import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'
import './index.css'

const Home = () => {
  const [teams, setTeams] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getTeams = async () => {
      const response = await fetch('https://apis.ccbp.in/ipl')
      const data = await response.json()
      const updatedTeams = data.teams.map(team => ({
        id: team.id,
        name: team.name,
        teamImageUrl: team.team_image_url,
      }))
      setTeams(updatedTeams)
      setIsLoading(false)
    }
    getTeams()
  }, [])

  return (
    <div className="home-container">
      {isLoading && (
        <div data-testid="loader">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      )}

      {!isLoading && (
        <>
          <div className="ipl-header">
            <img
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl logo"
              className="ipl-logo"
            />
            <h1 className="ipl-heading">IPL Dashboard</h1>
          </div>
          <ul className="teams-list">
            {teams.map(team => (
              <TeamCard key={team.id} teamData={team} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default Home
