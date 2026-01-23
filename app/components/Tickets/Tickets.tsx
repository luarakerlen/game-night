import styles from './Tickets.module.css';

const Tickets = () => {
  const ticketTypes = [
    {
      type: 'Individual',
      price: 'R$ 30,00',
      description: 'Por detetive',
      features: ['Acesso completo à investigação', 'Direito a todos os jogos de tabuleiro', 'Participação no sorteio de brindes'],
      popular: false
    },
    {
      type: 'Equipe',
      price: 'R$ 25,00',
      description: 'Por detetive (a partir de 3 pessoas)',
      features: ['Acesso completo à investigação', 'Direito a todos os jogos de tabuleiro', 'Participação no sorteio de brindes', 'Desconto especial para equipes'],
      popular: true
    },
    {
      type: 'Simples',
      price: 'R$ 20,00',
      description: 'Por pessoa',
      features: ['Direito a todos os jogos de tabuleiro disponíveis', 'Não participa da investigação', 'Acesso ao ambiente do evento'],
      popular: false
    }
  ];

  const eventInfo = {
    date: '7 de Fevereiro',
    time: '18h30 às 22h',
    location: 'Pizzaria e Galeto\'s Bergz'
  };

  return (
    <section className={styles.tickets}>
      <div className={styles.backgroundTexture}></div>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Informações do Evento</h2>
          <div className={styles.decorationLine}></div>
        </div>

        <div className={styles.eventDetails}>
          <div className={styles.detailCard}>
            <div className={styles.icon}>📅</div>
            <h3>Quando?</h3>
            <p>{eventInfo.date}</p>
            <p className={styles.time}>{eventInfo.time}</p>
          </div>
          
          <div className={styles.detailCard}>
            <div className={styles.icon}>📍</div>
            <h3>Onde?</h3>
            <p>{eventInfo.location}</p>
          </div>
        </div>

        <div className={styles.ticketsHeader}>
          <h2 className={styles.title}>Ingressos</h2>
          <div className={styles.decorationLine}></div>
        </div>

        <div className={styles.ticketsGrid}>
          {ticketTypes.map((ticket, index) => (
            <div 
              key={index} 
              className={`${styles.ticketCard} ${ticket.popular ? styles.popular : ''}`}
            >
              {ticket.popular && (
                <div className={styles.popularBadge}>Mais Popular</div>
              )}
              
              <div className={styles.ticketHeader}>
                <h3 className={styles.ticketType}>{ticket.type}</h3>
                <div className={styles.price}>
                  <span className={styles.currency}>{ticket.price}</span>
                </div>
                <p className={styles.ticketDescription}>{ticket.description}</p>
              </div>
              
              <ul className={styles.featuresList}>
                {ticket.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={styles.feature}>
                    <span className={styles.checkmark}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tickets;
