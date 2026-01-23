import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import EventInfo from './components/EventInfo/EventInfo';
import Tickets from './components/Tickets/Tickets';
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <Hero />
      <EventInfo />
      <Tickets />
    </main>
  );
}
