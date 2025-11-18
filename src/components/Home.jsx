import React from 'react'
import BrowseOurTopCourses from './home/BrowseOurTopCourses'
import Top from './home/Top'
import Klevr from './JoinKlevr'
import Trending from './home/TrendingCourses'
import Webinar  from './home/UpcomingWebinar'
import Started  from './home/GetStarted'

function Home() {
  return (
    <div>
      <Top/>
      <BrowseOurTopCourses/>
      <Klevr/>
      <Trending/>
      <Webinar/>
      <Started/>
    </div>
  )
}

export default Home
