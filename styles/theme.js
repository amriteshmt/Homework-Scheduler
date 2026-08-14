import { createTheme } from '@mui/material/styles';

const dark = {
	page: '#101114',
	surface: '#18191e',
	elevated: '#202127',
	border: '#303139',
	borderHover: '#464752',
	text: '#f1f1f3',
	secondaryText: '#a7a8b2',
	muted: '#767782',
	input: '#15161a',
};

const getTheme = (mode = 'light') => {
	const isDark = mode === 'dark';
	const colors = isDark ? dark : null;

	return createTheme({
		palette: {
			mode,
			primary: { main: isDark ? '#8b8cff' : '#4f46e5', light: isDark ? '#292a58' : '#eef2ff', dark: isDark ? '#c6c7ff' : '#3730a3', contrastText: isDark ? '#11111a' : '#ffffff' },
			secondary: { main: isDark ? '#5eead4' : '#0f766e' },
			background: isDark ? { default: colors.page, paper: colors.surface } : { default: '#f7f8fc', paper: '#ffffff' },
			text: isDark ? { primary: colors.text, secondary: colors.secondaryText, disabled: colors.muted } : { primary: '#182033', secondary: '#667085', disabled: '#98a2b3' },
			divider: isDark ? colors.border : '#e4e7ec',
			action: isDark ? { hover: '#24252c', selected: '#292a58', disabled: '#24252a', disabledBackground: '#24252a' } : { hover: '#f2f4f7', selected: '#eef2ff' },
			success: { main: isDark ? '#4ade80' : '#16865b' }, warning: { main: isDark ? '#fbbf24' : '#b45309' }, error: { main: isDark ? '#fb7185' : '#b42318' }, info: { main: isDark ? '#7dd3fc' : '#2563eb' },
		},
		typography: {
			fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
			h1: { fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 750, letterSpacing: '-0.055em', lineHeight: 1.05 }, h2: { fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 720, letterSpacing: '-0.045em' }, h3: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.035em' }, h4: { fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.025em' }, h5: { fontSize: '1.2rem', fontWeight: 680 }, h6: { fontWeight: 650 }, button: { fontWeight: 650, textTransform: 'none', letterSpacing: '-0.01em' },
		},
		shape: { borderRadius: 12 },
		components: {
			MuiCssBaseline: { styleOverrides: { body: { backgroundColor: isDark ? colors.page : '#f7f8fc', transition: 'background-color .2s ease, color .2s ease' }, '*': { scrollbarColor: isDark ? '#464752 #18191e' : undefined } } },
			MuiButton: { styleOverrides: { root: { borderRadius: 9, boxShadow: 'none', padding: '9px 16px', transition: 'background-color .16s ease, border-color .16s ease, transform .16s ease', '&:hover': { transform: 'translateY(-1px)', boxShadow: 'none' } }, contained: { '&:hover': { backgroundColor: isDark ? '#a5a6ff' : '#4338ca' } }, outlined: { borderColor: isDark ? colors.border : '#d0d5dd', color: isDark ? colors.text : '#344054', '&:hover': { borderColor: isDark ? colors.borderHover : '#98a2b3', backgroundColor: isDark ? colors.elevated : '#f8f9fc' } } } },
			MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' }, outlined: { borderColor: isDark ? colors.border : '#e5e7eb' } } },
			MuiCard: { styleOverrides: { root: { backgroundColor: isDark ? colors.surface : undefined, boxShadow: isDark ? '0 1px 2px rgba(0,0,0,.24)' : '0 1px 2px rgba(16,24,40,.04)', borderColor: isDark ? colors.border : '#e4e7ec' } } },
			MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: isDark ? colors.input : '#fff', '& .MuiOutlinedInput-notchedOutline': { borderColor: isDark ? colors.border : '#d0d5dd' }, '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: isDark ? colors.borderHover : '#98a2b3' }, '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: isDark ? '#8b8cff' : '#4f46e5', borderWidth: 2 } } } },
			MuiInputLabel: { styleOverrides: { root: { color: isDark ? colors.secondaryText : undefined, '&.Mui-focused': { color: isDark ? '#a5a6ff' : undefined } } } },
			MuiTableCell: { styleOverrides: { head: { color: isDark ? colors.secondaryText : '#475467', backgroundColor: isDark ? colors.elevated : '#f9fafb', fontWeight: 650 }, root: { borderColor: isDark ? colors.border : '#eaecf0' } } },
			MuiTableRow: { styleOverrides: { root: { '&.MuiTableRow-hover:hover': { backgroundColor: isDark ? '#202127' : '#f9fafb' } } } },
			MuiMenu: { styleOverrides: { paper: { backgroundColor: isDark ? '#202127' : undefined, border: `1px solid ${isDark ? colors.border : '#e4e7ec'}`, boxShadow: isDark ? '0 12px 28px rgba(0,0,0,.32)' : undefined } } },
			MuiDialog: { styleOverrides: { paper: { backgroundColor: isDark ? '#202127' : undefined, border: `1px solid ${isDark ? colors.border : '#e4e7ec'}`, boxShadow: isDark ? '0 20px 48px rgba(0,0,0,.45)' : undefined } } },
			MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: isDark ? '#303139' : undefined, color: isDark ? colors.text : undefined } } },
			MuiSkeleton: { styleOverrides: { root: { backgroundColor: isDark ? '#282930' : undefined, '&::after': { background: isDark ? 'linear-gradient(90deg, transparent, rgba(255,255,255,.055), transparent)' : undefined } } } },
		},
	});
};

export default getTheme;
