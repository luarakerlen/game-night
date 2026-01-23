import styles from './Buttons.module.css';

export const SymplaButton = () => {
	const handleSymplaClick = () => {
		window.open(
			'https://www.sympla.com.br/evento/espirito-ludico-gamenight-investigacao/3286120',
			'_blank',
		);
	};

	return (
		<button
			onClick={handleSymplaClick}
			className={`${styles.button} ${styles.symplaButton}`}
		>
			Comprar via Sympla
		</button>
	);
};

export const WhatsappButton = ({ ticketType }: { ticketType?: string }) => {
	const handleWhatsAppClick = () => {
		const message = encodeURIComponent(
			`Olá! Gostaria de comprar ingressos ${ticketType ? `do tipo ${ticketType}` : ''} para o Espírito Lúdico Game Night - Investigação pelo Pix.`,
		);
		window.open(`https://wa.me/5527995240773?text=${message}`, '_blank');
	};

	return (
		<button
			onClick={handleWhatsAppClick}
			className={`${styles.button} ${styles.whatsappButton}`}
		>
			Comprar via PIX (Sem taxa)
		</button>
	);
};
