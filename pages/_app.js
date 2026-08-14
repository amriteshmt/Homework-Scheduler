import { Fragment, useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import '../styles/globals.css';

import { CssBaseline, Stack, LinearProgress, ThemeProvider } from '@mui/material';
import getTheme from '../styles/theme';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import AuthContextProvider from '../components/Utils/AuthContextProvider';

function MyApp({ Component, pageProps }) {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const Layout = Component.Layout || Fragment;
	const LayoutProps = Component.LayoutProps || {};
	const [mode, setMode] = useState('light');
	const theme = useMemo(() => getTheme(mode), [mode]);

	useEffect(() => {
		document.documentElement.dataset.colorMode = mode;
		document.documentElement.style.colorScheme = mode;
	}, [mode]);

	useEffect(() => {
		// initialize mode from localStorage or prefers-color-scheme
		try {
			const stored = localStorage.getItem('themeMode');
			if (stored === 'light' || stored === 'dark') {
				setMode(stored);
				return;
			}
		} catch (e) {}

		if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
			setMode('dark');
		}
	}, []);

	const toggleMode = () => {
		setMode(prev => {
			const next = prev === 'dark' ? 'light' : 'dark';
			try { localStorage.setItem('themeMode', next); } catch (e) {}
			return next;
		});
	};

	useEffect(() => {
		const handleChangeStart = () => setLoading(true);
		const handleChangeComplete = () => setLoading(false);

		router.events.on('routeChangeStart', handleChangeStart);
		router.events.on('routeChangeComplete', handleChangeComplete);

		return () => {
			router.events.off('routeChangeStart', handleChangeStart);
			router.events.off('routeChangeComplete', handleChangeComplete);
		};
	}, [router]);

	return (
		<Fragment>
			<Head>
				<title>Homework Scheduler</title>
			</Head>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				<AuthContextProvider>
				<Stack sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary', transition: 'background-color .2s ease, color .2s ease' }}>
					{loading && <LinearProgress />}
					<Header mode={mode} toggleMode={toggleMode} />
					<Layout {...LayoutProps}>
						<Component {...pageProps} />
					</Layout>
					<Footer />
				</Stack>
				</AuthContextProvider>
			</ThemeProvider>
		</Fragment>
	);
}

export default MyApp;
