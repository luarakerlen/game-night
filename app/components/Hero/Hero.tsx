'use client';

import Image from 'next/image';
import Countdown from '../Countdown/Countdown';
import styles from './Hero.module.css';

const Hero = () => {
	const handleSymplaClick = () => {
		window.open(
			'https://www.sympla.com.br/evento/espirito-ludico-gamenight-investigacao/3286120',
			'_blank',
		);
	};

	const handleWhatsAppClick = () => {
		const message = encodeURIComponent(
			'Olá! Gostaria de comprar ingresso para o Espírito Lúdico Game Night - Investigação pelo Pix.',
		);
		window.open(`https://wa.me/5527995240773?text=${message}`, '_blank');
	};

	return (
		<section className={styles.hero}>
			<div className={styles.backgroundTexture}></div>
			<div className={styles.container}>
				<div className={styles.artContainer}>
					<Image
						src='/artes-investicacao/arte-principal.png'
						alt='Espírito Lúdico Game Night - Investigação'
						width={800}
						height={600}
						className={styles.mainArt}
						priority
					/>
				</div>

				<div className={styles.buttonsContainer}>
					<button
						onClick={handleSymplaClick}
						className={`${styles.button} ${styles.symplaButton}`}
					>
						Comprar no Sympla
					</button>
					<button
						onClick={handleWhatsAppClick}
						className={`${styles.button} ${styles.whatsappButton}`}
					>
						Comprar via WhatsApp (Sem taxa)
					</button>
				</div>

				<Countdown />
			</div>
		</section>
	);
};

export default Hero;
