import React from 'react'

const Countdown = ({hours,mins,seconds}) => {
  return (
    <div>
      {hours < 10?`0${hours}`:hours}:{mins < 10?`0${mins}`:mins}:{seconds < 10?`0${seconds}`:seconds}
    </div>
  )
}

export default Countdown
