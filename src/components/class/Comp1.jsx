import React, { Component } from 'react';
import './Comp1.css';

export class Comp1 extends Component {
  render() {
    return (
      <div className="comp1-container">
        <h1 className="comp1-title">Окуучулар жөнүндө</h1>
        <p className="comp1-subtitle">
          Бул класста окуучулардын саны жана бөлүмдөрү көрсөтүлгөн. Бардык окуучулар билим алууда активдүү жана аракетчил.
        </p>
        <ul className="comp1-list">
          <li>9a: 5 окуучу  жакшы окуучу</li>
          <li>9б: 4 окуучу  жакшы окуучу</li>
          <li>9в: 9 окуучу  жакшы окуучу</li>
          <li>9г: 3 окуучу  жакшы окуучу</li>
        </ul>
      </div>
    );
  }
}

export default Comp1;
