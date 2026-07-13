import React from 'react'

import './styles.css'

export default async function HomePage() {
  return (
    <div className="home">
      <div className="content">
        <h1>HealthStrat CMS</h1>
        <p>Manage fixed page Globals, media, navigation, and site settings for the HealthStrat website.</p>
        <div className="links">
          <a className="admin" href="/admin" rel="noopener noreferrer">
            Go to admin panel
          </a>
          <a className="docs" href="/api/globals/home-page?draft=false&depth=2" rel="noopener noreferrer">
            View Home Page Global API
          </a>
        </div>
      </div>
    </div>
  )
}
