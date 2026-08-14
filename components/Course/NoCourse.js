import { useState, useContext } from 'react';
import { useRouter } from 'next/router';
import { Box, Stack, Typography, Button, Icon, Paper } from '@mui/material';

import authContext from '../../helpers/auth-context';
import CreateCourse from './CreateCourse';

const NoCourse = ({ title, subTitle, addBtn = true, browseBtn = true }) => {
	const router = useRouter();
	const [openCreateModal, setOpenCreateModal] = useState(false);
	const { isAuthenticated } = useContext(authContext);

	const onCreateCourse = () => {
		if (!isAuthenticated) {
			router.push('/login');
		} else {
			setOpenCreateModal(true);
		}
	};

	return (
		<Box
			sx={{
				textAlign: 'center',
				width: '100%',
				maxWidth: 650, mx: 'auto', px: 2, py: { xs: 7, md: 12 },
			}}
		>
			<CreateCourse
				open={openCreateModal}
				handleClose={() => setOpenCreateModal(false)}
			/>
			<Paper variant="outlined" sx={{ p: { xs: 3, sm: 5 }, borderRadius: 3 }}>
			<Icon color="primary" sx={{ fontSize: 34, mb: 1 }}>school</Icon>
			<Typography variant="h4" gutterBottom>
				{title || 'You are not enrolled in any Courses'}
			</Typography>
			<Typography variant="body1" color="text.secondary" gutterBottom>
				{subTitle || 'Create or browse courses to enroll in them.'}
			</Typography>

			<Stack sx={{ pt: 3 }} direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
				{addBtn && (
					<Button variant="contained" color="primary" onClick={onCreateCourse}>
						<Icon>add</Icon>
						Create Course
					</Button>
				)}
				{browseBtn && (
					<Button
						variant="outlined"
						onClick={() => {
							router.push('/courses');
						}}
					>
						<Icon>search</Icon>
						Browse Courses
					</Button>
				)}
			</Stack>
			</Paper>
		</Box>
	);
};

export default NoCourse;
