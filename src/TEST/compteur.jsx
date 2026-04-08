import React from "react";
export default class Compteur extends React.Component {
  constructor() {
    super();
    this.state = { compteur: 0 };
  }
  increment() {
    this.setState({
      compteur: this.state.compteur + 1,
    });
  }
  decrement() {
    this.setState({
      compteur: this.state.compteur - 1,
    });
  }
  render() {
    return (
      <div className="dd">
        <h2>compteur: {this.state.compteur}</h2>
        <div className="d">
        <button onClick={() => this.increment()}>increment</button>
        <button onClick={() => this.decrement()}>decrement</button>
        </div>
      </div>
    );
  }
}