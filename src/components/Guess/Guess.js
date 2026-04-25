import React from 'react';
import { range } from '../../utils';

function Guess({ guess }) {
  const letters = guess ? guess.split('') : range(0, 5).map(() => '');

  return (
    <p className="guess">
      {letters.map((letter) => (
        <span className="cell">{letter}</span>
      ))}
    </p>
  );
}

export default Guess;
