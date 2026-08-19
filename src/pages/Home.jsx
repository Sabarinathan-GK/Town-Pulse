import React from 'react'
import FeatureEvents from './FeatureEvents'
import ThisWeekend from './ThisWeekend'
import Subscribe from './Subscribe'
import RecommendationPanel from '../components/RecommendationPanel'
import EventDiscovery from './EventDiscovery'

function Home() {
  return (
    <>
      <EventDiscovery />
      <FeatureEvents />
      <ThisWeekend />
      <RecommendationPanel />
      <Subscribe />
    </>
  )
}

export default Home