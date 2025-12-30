import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

const TeamMatches = () => {
  const [teamMatchesData, setTeamMatchesData] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const {id} = useParams()

  useEffect(() => {
    const getTeamMatches = async () => {
      const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
      const data = await response.json()

      const updatedData = {
        teamBannerUrl: data.team_banner_url,
        latestMatchDetails: {
          umpires: data.latest_match_details.umpires,
          result: data.latest_match_details.result,
          manOfTheMatch: data.latest_match_details.man_of_the_match,
          id: data.latest_match_details.id,
          date: data.latest_match_details.date,
          venue: data.latest_match_details.venue,
          competingTeam: data.latest_match_details.competing_team,
          competingTeamLogo: data.latest_match_details.competing_team_logo,
          firstInnings: data.latest_match_details.first_innings,
          secondInnings: data.latest_match_details.second_innings,
          matchStatus: data.latest_match_details.match_status,
        },
        recentMatches: data.recent_matches.map(each => ({
          umpires: each.umpires,
          result: each.result,
          manOfTheMatch: each.man_of_the_match,
          id: each.id,
          date: each.date,
          venue: each.venue,
          competingTeam: each.competing_team,
          competingTeamLogo: each.competing_team_logo,
          firstInnings: each.first_innings,
          secondInnings: each.second_innings,
          matchStatus: each.match_status,
        })),
      }

      setTeamMatchesData(updatedData)
      setIsLoading(false)
    }
    getTeamMatches()
  }, [id])

  const renderTeamMatches = () => {
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatchesData

    return (
      <div className={`team-matches-container ${id.toLowerCase()}`}>
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />
        <LatestMatch latestMatch={latestMatchDetails} />
        <ul className="recent-matches-list">
          {recentMatches.map(match => (
            <MatchCard key={match.id} matchDetails={match} />
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="team-matches-bg">
      {isLoading && (
        <div data-testid="loader">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      )}

      {!isLoading && renderTeamMatches()}
    </div>
  )
}

export default TeamMatches
