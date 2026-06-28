import React from 'react'

const DisplaySearch = (props) => {

    let {firstName,lastName} = props
    
  return (
      <>
          <article className="searchCard">
            <h2>{firstName} {lastName}</h2>
          </article>
      </>
  )
}
export default DisplaySearch
