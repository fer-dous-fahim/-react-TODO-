import React from 'react'

const BioData = (props) => {
    const {name, email, phone, skills, interests} = props;

  return (
    <div>
      <h1>Bio Data of {name}</h1>
      <h6>Email: {email}</h6>
      <h6>Phone: {phone}</h6>
      <ul>Skills:
        {skills.map((skill) => (
			<li key={skill}>{skill}</li>
	    ))}
      </ul>
      <ul>Interests:
        {interests.map((interest) => (
            <li key={interest}>{interest}</li>
        ))}
      </ul>
    </div>
  )
}

export default BioData;
