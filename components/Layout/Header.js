import { useState, useContext, useEffect } from 'react';
import { useTheme } from '@mui/material/styles';
import { useRouter } from 'next/router';
import Link from 'next/link';

import webRoutes from '../../helpers/webRoutes';
import { reqLogout } from '../../services/api/auth';
import authContext from '../../helpers/auth-context';
import { Link as MUILink } from '@mui/material';
import Icon from '@mui/material/Icon';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

const pages = [
	webRoutes.dashboard,
	webRoutes.courses,
	webRoutes.login,
	webRoutes.signup,
];
const settings = [webRoutes.profile];

const ResponsiveAppBar = ({ mode, toggleMode }) => {
	const router = useRouter();
	const theme = useTheme();
	const { isAuthenticated, logout, user } = useContext(authContext);
	const [anchorElNav, setAnchorElNav] = useState(null);
	const [anchorElUser, setAnchorElUser] = useState(null);

	const handleOpenNavMenu = event => {
		setAnchorElNav(event.currentTarget);
	};
	const handleOpenUserMenu = event => {
		setAnchorElUser(event.currentTarget);
	};

	const handleCloseNavMenu = () => {
		setAnchorElNav(null);
	};

	const handleCloseUserMenu = () => {
		setAnchorElUser(null);
	};

	const handleLogout = async () => {
		handleCloseUserMenu();
		await reqLogout();
		logout();
		router.replace('/login');
	};

	return (
		<AppBar position="sticky" elevation={0} color="transparent" sx={{ bgcolor: theme.palette.mode === 'dark' ? 'rgba(6,10,20,.7)' : 'rgba(255,255,255,.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid', borderColor: 'divider' }}>
			<Container maxWidth="lg">
				<Toolbar disableGutters sx={{ minHeight: '68px !important' }}>
					<Link href="/" passHref>
						<MUILink
							variant="h6"
							underline="none"
							color="inherit"
							sx={{ mr: 2, display: { xs: 'none', md: 'flex' } }}
						>
							<Icon sx={{ mr: 1, color: 'primary.main' }}>event_note</Icon>Homework Scheduler
						</MUILink>
					</Link>
					<Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
						<IconButton
							size="large"
							aria-label="account of current user"
							aria-controls="menu-appbar"
							aria-haspopup="true"
							onClick={handleOpenNavMenu}
							color="inherit"
						>
							<Icon>menu</Icon>
						</IconButton>
						<Menu
							id="menu-appbar"
							anchorEl={anchorElNav}
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'left',
							}}
							keepMounted
							transformOrigin={{
								vertical: 'top',
								horizontal: 'left',
							}}
							open={Boolean(anchorElNav)}
							onClose={handleCloseNavMenu}
							sx={{
								display: { xs: 'block', md: 'none' },
							}}
						>
							{pages.map(page => {
								if (!page.beforeAuth && !isAuthenticated) {
									return null;
								}
								if (!page.afterAuth && isAuthenticated) {
									return null;
								}
								return (
									<MenuItem key={page.title} onClick={handleCloseNavMenu}>
										<Link href={page.path} passHref>
											<Typography
												textAlign="center"
												sx={{ textTransform: 'capitalize' }}
											>
												{page.title}
											</Typography>
										</Link>
									</MenuItem>
								);
							})}
						</Menu>
					</Box>
					<Link href="/" passHref>
						<MUILink
							variant="h6"
							color="inherit"
							underline="none"
							sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}
						>
							<Icon sx={{ mr: 1, color: 'primary.main' }}>event_note</Icon>Homework Scheduler
						</MUILink>
					</Link>
					<Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
						{pages.map(page => {
							if (!isAuthenticated && (page.path === '/login' || page.path === '/signup')) return null;
							if (!page.beforeAuth && !isAuthenticated) {
								return null;
							}
							if (!page.afterAuth && isAuthenticated) {
								return null;
							}
							return (
								<Link href={page.path} key={page.title} passHref>
									<MUILink
										sx={{
											my: 2,
											mx: 1,
											color: 'text.secondary',
											display: 'block',
											textTransform: 'capitalize',
										}}
									>
										{page.title}
									</MUILink>
								</Link>
							);
						})}
					</Box>
					{/* Theme toggle - always visible */}
					<Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
						<IconButton onClick={toggleMode} sx={{ mr: 1 }} title={mode === 'dark' ? 'Switch to light' : 'Switch to dark'}>
							<Icon>{mode === 'dark' ? 'light_mode' : 'dark_mode'}</Icon>
						</IconButton>
					</Box>
				{!isAuthenticated && <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}><Link href="/login" passHref><Button component="a" color="inherit">Log in</Button></Link><Link href="/signup" passHref><Button component="a" variant="contained">Get started</Button></Link></Box>}
				{isAuthenticated && (
					<Box sx={{ flexGrow: 0 }}>
						<Tooltip title="Open settings">
							<IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
								<Avatar alt={user?.firstName} src="#" />
							</IconButton>
						</Tooltip>
							<Menu
								sx={{ mt: '45px' }}
								id="menu-appbar"
								anchorEl={anchorElUser}
								anchorOrigin={{
									vertical: 'top',
									horizontal: 'right',
								}}
								keepMounted
								transformOrigin={{
									vertical: 'top',
									horizontal: 'right',
								}}
								open={Boolean(anchorElUser)}
								onClose={handleCloseUserMenu}
							>
								{settings.map(setting => (
									<MenuItem key={setting.title} onClick={handleCloseUserMenu}>
										<Link href={setting.path} passHref>
											<Typography
												textAlign="center"
												sx={{ textTransform: 'capitalize' }}
											>
												{setting.title}
											</Typography>
										</Link>
									</MenuItem>
								))}
								<MenuItem onClick={handleLogout}>
									<Typography textAlign="center">Logout</Typography>
								</MenuItem>
							</Menu>
						</Box>
					)}
				</Toolbar>
			</Container>
		</AppBar>
	);
};
export default ResponsiveAppBar;
