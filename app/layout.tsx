import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
	title: 'Espírito Lúdico Game Night - Investigação',
	description:
		'Participe da Espírito Lúdico Game Night - Investigação! Uma noite de mistério, jogos de tabuleiro e muita diversão. Reúna sua equipe e venha desvendar este caso intrigante.',
	keywords: [
		'Espírito Lúdico',
		'Game Night',
		'Investigação',
		'Jogos de Tabuleiro',
		'Evento',
		'Mistério',
	],
	openGraph: {
		title: 'Espírito Lúdico Game Night - Investigação',
		description:
			'Uma noite de mistério e investigação. Reúna sua equipe e venha desvendar este caso!',
		images: ['/artes-investicacao/arte-principal.png'],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='pt-BR'>
			<head>
				<base href='/game-night/' />
			</head>
			<body>{children}</body>
		</html>
	);
}
