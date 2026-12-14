import Shell from "./Shell.jsx";
import Hero from "./Hero.jsx";
import Teams from "./Teams.jsx";
import Powers from "./Powers.jsx";
import Steps from "./Steps.jsx";
import Action from "./Action.jsx";
import Why from "./Why.jsx";
import Faq from "./Faq.jsx";
import Demo from "./Demo.jsx";

export default function Landing() {
  return (
    <Shell home>
      <Hero />
      <Teams />
      <Powers />
      <Steps />
      <Action />
      <Why />
      <Faq />
      <Demo />
    </Shell>
  );
}
