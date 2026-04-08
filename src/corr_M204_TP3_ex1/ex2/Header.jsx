// export default function Header(props) {
//   return <h2 style={{ color: props.couleur }}>{props.titre}</h2>;
// }

export default function Header({ couleur, titre }) {
  return <h2 style={{ color: couleur }}>{titre}</h2>;
}
