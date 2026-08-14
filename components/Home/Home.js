import { useState, useContext, useEffect, useMemo } from 'react';

import { useRouter } from 'next/router';
import authContext from '../../helpers/auth-context';
import CreateCourse from '../Course/CreateCourse';

import { Typography, Container, Stack, Box, Button, Icon, Paper, Grid, Chip } from '@mui/material';

const getDaysUntil = dueDate => {
	const now = new Date();
	const target = new Date(dueDate);
	target.setHours(0, 0, 0, 0);
	now.setHours(0, 0, 0, 0);
	return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
};

const formatDayLabel = date =>
	new Date(date).toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
	});

const Home = () => {
	const router = useRouter();
	const [openCreateModal, setOpenCreateModal] = useState(false);
	const [assignments, setAssignments] = useState([]);
	const [isLoadingOverview, setIsLoadingOverview] = useState(false);
	const { isAuthenticated, user } = useContext(authContext);

	useEffect(() => {
		if (!isAuthenticated || !user?.courses?.length) {
			setAssignments([]);
			return;
		}

		let isActive = true;
		setIsLoadingOverview(true);

		Promise.all(
			user.courses.map(async courseId => {
				const response = await fetch(`/api/courses/${courseId}/assignments`, {
					credentials: 'include',
				});
				if (!response.ok) {
					return [];
				}
				const data = await response.json();
				return Array.isArray(data) ? data : [];
			}),
		)
			.then(results => {
				if (!isActive) return;
				const flattened = results.flat();
				const uniqueAssignments = flattened.filter(
					(assignment, index, all) =>
						all.findIndex(item => item._id === assignment._id) === index,
				);
				setAssignments(
					uniqueAssignments.sort(
						(a, b) => new Date(a.dueDate) - new Date(b.dueDate),
					),
				);
			})
			.finally(() => {
				if (isActive) setIsLoadingOverview(false);
			});

		return () => {
			isActive = false;
		};
	}, [isAuthenticated, user]);

	const overview = useMemo(() => {
		const upcoming = assignments
			.filter(assignment => getDaysUntil(assignment.dueDate) >= 0)
			.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

		const nextAssignment = upcoming[0] || assignments[0];
		const thisWeekCount = upcoming.filter(assignment => getDaysUntil(assignment.dueDate) <= 7).length;
		const overdueCount = assignments.filter(assignment => getDaysUntil(assignment.dueDate) < 0).length;

		const previewDays = Array.from({ length: 7 }, (_, index) => {
			const date = new Date();
			date.setDate(date.getDate() + index);
			date.setHours(0, 0, 0, 0);
			return {
				key: date.toISOString(),
				label: date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }),
				items: assignments.filter(assignment => {
					const dueDate = new Date(assignment.dueDate);
					dueDate.setHours(0, 0, 0, 0);
					return dueDate.getTime() === date.getTime();
				}),
			};
		});

		return {
			nextAssignment,
			thisWeekCount,
			overdueCount,
			previewDays,
		};
	}, [assignments]);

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
					<Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
						<Box>
							<Typography fontWeight={700}>Assignment overview</Typography>
							<Typography variant="caption" color="text.secondary">
								{isAuthenticated ? 'Your upcoming work' : 'Your upcoming work'}
							</Typography>
						</Box>
						<Chip
							size="small"
							color={overview.overdueCount > 0 ? 'warning' : 'primary'}
							label={
								overview.overdueCount > 0 ? `${overview.overdueCount} overdue` : 'Balanced week'
							}
						/>
					</Stack>
					<Grid container spacing={1} sx={{ mt: 1 }}>
						{overview.previewDays.map((day, index) => (
							<Grid item xs={12 / 7} key={day.key}>
								<Box
									className="preview-day"
									sx={
										index === 2 && day.items.length
											? { borderColor: 'primary.main', bgcolor: 'primary.light' }
											: {}
									}
								>
									<Typography variant="caption" fontWeight={700}>{day.label}</Typography>
									{day.items.slice(0, 2).map(item => (
										<Box key={item._id} className="preview-event">
											{item.title}
										</Box>
									))}
								</Box>
							</Grid>
						))}
					</Grid>
					<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}>
						<Box sx={{ flex: 1, p: 1.5, bgcolor: 'action.hover', border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
							<Typography variant="caption" color="text.secondary">UPCOMING</Typography>
							<Typography fontWeight={700} sx={{ mt: 0.5 }}>
								{overview.nextAssignment ? overview.nextAssignment.title : 'No assignments yet'}
							</Typography>
							<Typography variant="caption" color="primary.main">
								{overview.nextAssignment
									? `Due ${formatDayLabel(overview.nextAssignment.dueDate)}`
									: 'Create or join a course to get started'}
							</Typography>
						</Box>
						<Box sx={{ flex: 1, p: 1.5, bgcolor: 'action.hover', border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
							<Typography variant="caption" color="text.secondary">WORKLOAD</Typography>
							<Typography fontWeight={700} sx={{ mt: 0.5 }}>
								{overview.thisWeekCount || 0} assignments this week
							</Typography>
							<Typography variant="caption" color={overview.overdueCount > 0 ? 'warning.main' : 'success.main'}>
								{overview.overdueCount > 0
									? `${overview.overdueCount} overdue`
									: 'Evenly distributed'}
							</Typography>
						</Box>
					</Stack>
					{isLoadingOverview && <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>Loading your assignment overview…</Typography>}
				</Paper>
			</Container>
			<Box sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider', py: { xs: 7, md: 10 } }}><Container maxWidth="lg"><Box sx={{ maxWidth: 550, mb: 5 }}><Typography variant="h2">Make academic planning feel manageable.</Typography><Typography color="text.secondary" sx={{ mt: 1.5 }}>The essentials, presented clearly for teachers and students.</Typography></Box><Grid container spacing={4}>{[["event_available","Workload-aware deadlines","See commitments and assignments together before setting a due date."],["checklist","Clear assignment tracking","Keep every assignment, submission, and deadline organized in one place."],["groups","Course spaces that stay focused","Create, join, and manage course work without clutter."]].map(([icon, title, text]) => <Grid item xs={12} md={4} key={title}><Icon color="primary" sx={{ p: 1, boxSizing: 'content-box', bgcolor: 'primary.light', borderRadius: 2 }}>{icon}</Icon><Typography variant="h5" sx={{ mt: 2 }}>{title}</Typography><Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>{text}</Typography></Grid>)}</Grid></Container></Box>
		</Box>
	);
};

export default Home;
