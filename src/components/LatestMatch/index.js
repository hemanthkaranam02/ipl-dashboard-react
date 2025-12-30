import './index.css'

const LatestMatch = ({latestMatch}) => {
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatch

  return (
    <div className="latest-match-container">
      <p className="competing-team">{competingTeam}</p>
      <p className="date">{date}</p>
      <p className="venue">{venue}</p>
      <p className="result">{result}</p>
      <p className="first-innings">{firstInnings}</p>
      <p className="second-innings">{secondInnings}</p>
      <p className="man-of-the-match">{manOfTheMatch}</p>
      <p className="umpires">{umpires}</p>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="competing-team-logo"
      />
    </div>
  )
}

export default LatestMatch
