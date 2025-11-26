import React from 'react';
import './style.css';

function Block() {
  return (
    <div className="block-container">
      <h1 className="block-title">Окуучулар</h1>
      <h2 className="block-subtitle">Окуучулардын саны</h2>
      <ol className="block-list">
         <li>9a:30       окуучу окуйт  </li>
          <li>9б:30     окуучу окуйт</li>
          <li>9в:30     окуучу окуйт  </li>
          <li>9г:30     окуучу окуйт  </li>
      </ol>
    </div>
  );
}

export default Block;
