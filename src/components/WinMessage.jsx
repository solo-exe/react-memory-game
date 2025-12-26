import React from 'react'

const WinMessage = ({ moves }) => {
    return (
        <div className='win-message'>
            <h2>Congratulatons</h2>
            <p>You have completed the game with in <span>{moves}</span> moves </p>
        </div>
    )
}

export default WinMessage