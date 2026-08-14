import { Grid, Container, Typography, Box } from '@mui/material';

import CourseCard from './CourseCard';
import Divider from '@mui/material/Divider';

const CourseList = ({ title, courses, onClick }) => {
	return (
		<Container maxWidth="lg" sx={{ my: { xs: 4, md: 7 } }}>
			<Box sx={{ mb: 3 }}><Typography variant="h3">{title}</Typography><Typography color="text.secondary" sx={{ mt: .75 }}>Discover course spaces and their upcoming academic work.</Typography></Box>
			<Divider sx={{ mb: 3 }} />
			<Grid container spacing={3}>
				{courses.map(course => (
					<Grid item key={course._id} xs={12} sm={6} md={4}>
						<CourseCard course={course} onClick={onClick} />
					</Grid>
				))}
			</Grid>
		</Container>
	);
};

export default CourseList;
