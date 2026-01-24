import Script from 'next/script';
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
	metadataBase: new URL('https://espiritoludico-gamenight.vercel.app'),
	openGraph: {
		title: 'Espírito Lúdico Game Night - Investigação',
		description:
			'Uma noite de mistério e investigação. Reúna sua equipe e venha desvendar este caso! 7 de fevereiro, 18h30.',
		images: [
			{
				url: '/artes-investicacao/arte-principal.png',
				width: 1200,
				height: 630,
				alt: 'Espírito Lúdico Game Night - Investigação',
			},
		],
		url: 'https://espiritoludico-gamenight.vercel.app',
		siteName: 'Espírito Lúdico',
		locale: 'pt_BR',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Espírito Lúdico Game Night - Investigação',
		description:
			'Uma noite de mistério e investigação. Reúna sua equipe e venha desvendar este caso!',
		images: ['/artes-investicacao/arte-principal.png'],
	},
	icons: {
		icon: '/favicon.ico',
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
				<Script
					async
					src='https://www.googletagmanager.com/gtag/js?id=G-XQTWHTP1BE'
					strategy='afterInteractive'
				/>
				<Script id='google-analytics' strategy='afterInteractive'>
					{`
					window.dataLayer = window.dataLayer || [];
					function gtag(){dataLayer.push(arguments);}
					gtag('js', new Date());
					gtag('config', 'G-XQTWHTP1BE', {
						debug_mode: true,
					});
					`}
				</Script>
			</head>
			<body>{children}</body>
		</html>
	);
}
