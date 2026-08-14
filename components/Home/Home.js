import { useState, useContext } from 'react';

import { useRouter } from 'next/router';
import authContext from '../../helpers/auth-context';
import CreateCourse from '../Course/CreateCourse';

import { Typography, Container, Stack, Box, Button, Icon, Paper, Grid, Chip } from '@mui/material';

const Home = () => {
	const router = useRouter();
	const [openCreateModal, setOpenCreateModal] = useState(false);
	const { isAuthenticated } = useContext(authContext);

	const handleClose = () => {
		setOpenCreateModal(false);
	};

	const onCreateCourse = () => {
		if (isAuthenticated) {
			setOpenCreateModal(true);
		} else {
			router.push('/login');
		}
	};

	const onBrowseCourse = () => {
		router.push('/courses');
	};

	return (
		<Box component="main" sx={{ overflow: 'hidden' }}>
			<CreateCourse open={openCreateModal} handleClose={handleClose} />
			<Container maxWidth="lg" sx={{ pt: { xs: 8, md: 13 }, pb: { xs: 8, md: 12 } }}>
				<Stack alignItems="center" textAlign="center">
					<Chip icon={<Icon>auto_awesome</Icon>} label="Academic planning, without the chaos" sx={{ bgcolor: 'primary.light', color: 'primary.dark', fontWeight: 650, mb: 3 }} />
				<Typography
					component="h1"
					variant="h1"
					align="center"
					color="text.primary"
					sx={{ maxWidth: 830 }}
				>
					Better deadlines start with a clearer view of student workload.
				</Typography>
				<Typography
					variant="body1"
					align="center"
					color="text.secondary"
					sx={{ maxWidth: 650, mt: 3, fontSize: '1.12rem', lineHeight: 1.75 }}
				>
					Homework Scheduler helps educators plan assignments around the commitments students already have—so every deadline is thoughtful, visible, and manageable.
				</Typography>
				<Stack
					sx={{ pt: 4 }}
					direction={{ xs: 'column', sm: 'row' }}
					spacing={2}
					justifyContent="center"
				>
					<Button size="large" variant="contained" onClick={onCreateCourse} endIcon={<Icon>arrow_forward</Icon>}>
						Create a course
					</Button>
					<Button
						variant="outlined"
						size="large"
						onClick={onBrowseCourse}
					>
						Browse Courses
					</Button>
				</Stack>
				</Stack>
				<Paper className="home-preview" variant="outlined" sx={{ maxWidth: 930, mx: 'auto', mt: { xs: 7, md: 10 }, p: { xs: 1.5, sm: 3 }, borderRadius: 3 }}>
					<Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}><Box><Typography fontWeight={700}>Assignment overview</Typography><Typography variant="caption" color="text.secondary">October 2026 · All courses</Typography></Box><Chip size="small" color="primary" label="Balanced week" /></Stack>
					<Grid container spacing={1} sx={{ mt: 1 }}>
						{['Mon 12','Tue 13','Wed 14','Thu 15','Fri 16','Sat 17','Sun 18'].map((day, index) => <Grid item xs={12/7} key={day}><Box className="preview-day" sx={index === 2 ? { borderColor: 'primary.main', bgcolor: 'primary.light' } : {}}><Typography variant="caption" fontWeight={700}>{day}</Typography>{index === 1 && <Box className="preview-event">Physics lab</Box>}{index === 3 && <Box className="preview-event teal">Essay draft</Box>}{index === 5 && <Box className="preview-event">Problem set</Box>}</Box></Grid>)}
					</Grid>
					<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}><Box sx={{ flex: 1, p: 1.5, bgcolor: '#f8f9ff', borderRadius: 2 }}><Typography variant="caption" color="text.secondary">UPCOMING</Typography><Typography fontWeight={700}>Physics Lab Report</Typography><Typography variant="caption" color="primary.main">Due Tue, Oct 13</Typography></Box><Box sx={{ flex: 1, p: 1.5, bgcolor: '#f7fbfa', borderRadius: 2 }}><Typography variant="caption" color="text.secondary">WORKLOAD</Typography><Typography fontWeight={700}>3 assignments this week</Typography><Typography variant="caption" color="success.main">Evenly distributed</Typography></Box></Stack>
				</Paper>
			</Container>
			<Box sx={{ bgcolor: '#fff', borderTop: '1px solid', borderColor: 'divider', py: { xs: 7, md: 10 } }}><Container maxWidth="lg"><Box sx={{ maxWidth: 550, mb: 5 }}><Typography variant="h2">Make academic planning feel manageable.</Typography><Typography color="text.secondary" sx={{ mt: 1.5 }}>The essentials, presented clearly for teachers and students.</Typography></Box><Grid container spacing={4}>{[["event_available","Workload-aware deadlines","See commitments and assignments together before setting a due date."],["checklist","Clear assignment tracking","Keep every assignment, submission, and deadline organized in one place."],["groups","Course spaces that stay focused","Create, join, and manage course work without clutter."]].map(([icon, title, text]) => <Grid item xs={12} md={4} key={title}><Icon color="primary" sx={{ p: 1, boxSizing: 'content-box', bgcolor: 'primary.light', borderRadius: 2 }}>{icon}</Icon><Typography variant="h5" sx={{ mt: 2 }}>{title}</Typography><Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>{text}</Typography></Grid>)}</Grid></Container></Box>
		</Box>
	);
};

export default Home;
