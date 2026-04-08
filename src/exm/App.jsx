import questions from "./data";
import Entete from "./Entete";
import Question from "./Question";

const App = () => {
  return (
    <>
      <Entete titre="Titre" />
      {questions.map((e, i) => (
         <Question key={i} question={e}/>
      ))}
    </>
  );
};
export default App;