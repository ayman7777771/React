import React from "react";

export default class Header2 extends React.Component {
  render() {
    return <h3 
    style={{ color: this.props.couleur }}>
        {this.props.titre}</h3>;
  }
}
