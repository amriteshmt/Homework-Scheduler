import { createTheme } from '@mui/material/styles';

const theme = createTheme({
	palette: {
		primary: { main: '#4f46e5', dark: '#3730a3', light: '#eef2ff', contrastText: '#ffffff' },
		secondary: { main: '#0f766e', dark: '#115e59' },
		background: { default: '#f7f8fc', paper: '#ffffff' },
		text: { primary: '#182033', secondary: '#667085' },
		success: { main: '#16865b' },
		warning: { main: '#b45309' },
		error: { main: '#b42318' },
	},
	typography: {
		fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
		h1: { fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 750, letterSpacing: '-0.055em', lineHeight: 1.05 },
		h2: { fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 720, letterSpacing: '-0.045em' },
		h3: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.035em' },
		h4: { fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.025em' },
		h5: { fontSize: '1.2rem', fontWeight: 680 },
		h6: { fontWeight: 650 },
		button: { fontWeight: 650, textTransform: 'none', letterSpacing: '-0.01em' },
	},
	shape: { borderRadius: 12 },
	components: {
		MuiCssBaseline: { styleOverrides: { body: { backgroundColor: '#f7f8fc' } } },
		MuiButton: { styleOverrides: { root: { borderRadius: 9, boxShadow: 'none', padding: '9px 16px', transition: 'background-color .18s ease, transform .18s ease, box-shadow .18s ease', '&:hover': { boxShadow: '0 6px 14px rgba(79,70,229,.18)', transform: 'translateY(-1px)' } }, outlined: { borderColor: '#d0d5dd', color: '#344054', '&:hover': { borderColor: '#aab2c2', backgroundColor: '#f8f9fc', boxShadow: 'none' } } } },
		MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' }, outlined: { borderColor: '#e5e7eb' } } },
		MuiCard: { styleOverrides: { root: { boxShadow: '0 1px 2px rgba(16,24,40,.04)', borderColor: '#e4e7ec' } } },
		MuiTextField: { defaultProps: { size: 'small' } },
		MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: '#fff', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d0d5dd' }, '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#98a2b3' }, '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 2 } } } },
		MuiTableCell: { styleOverrides: { head: { color: '#475467', backgroundColor: '#f9fafb', fontWeight: 650 }, root: { borderColor: '#eaecf0' } } },
	},
});

export default theme;
