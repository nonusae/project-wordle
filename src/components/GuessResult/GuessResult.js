import React from 'react';

function GuessResult({ guesses }) {
  console.log(guesses);
  return (
    <div className="guess-results">
      {guesses.map((guess) => {
        return (
          <p key={crypto.randomUUID()} className="guess">
            {guess}
          </p>
        );
      })}
    </div>
  );
}

export default GuessResult;
