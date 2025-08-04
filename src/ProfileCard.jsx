// Author: Lungani Xulu
// Description: A reusable React component that displays a team member's profile card 
// with a photo, name, job title, and bio or contact information.

import React from 'react'

function ProfileCard({name , title , image , bio}) {
    return(
        <div className="profile-card">
            <img src={image} alt="" />
            <h2>{name}</h2>
            <h4>{title}</h4>
            <p>{bio}</p>
        </div>
    )
}

export default ProfileCard;