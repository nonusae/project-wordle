import React from 'react';
import { range } from '../../utils';

function Guess({ guess }) {
  const guessResult = guess
    ? guess
    : range(0, 5).map(() => ({ letter: '', status: '' }));

  return (
    <p className="guess">
      {guessResult.map((letter, index) => (
        <span key={index} className={`cell ${letter.status}`}>
          {letter.letter}
        </span>
      ))}
    </p>
  );
}

export default Guess;
