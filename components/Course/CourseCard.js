import { Card, CardContent, Typography, Icon, Stack, Chip, Box } from '@mui/material';

const CourseCard = ({ course, onClick }) => {
	const handleClick = () => {
		if (onClick) {
			onClick(course);
		}
	};

	return (
		<Card
			variant="outlined"
			sx={{
				borderRadius: 2,
				height: '100%',
				cursor: 'pointer',
				transition: 'transform .18s ease, box-shadow .18s ease, border-color .18s ease',
				'&:hover': { transform: 'translateY(-2px)', bgcolor: 'action.hover', boxShadow: '0 8px 18px rgba(0,0,0,.12)', borderColor: 'primary.main' },
			}}
			onClick={handleClick}
		>
			<CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
				<Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}><Typography variant="h6">{course.name}</Typography><Chip size="small" label={course.code} sx={{ bgcolor: 'primary.light', color: 'primary.dark', fontWeight: 650 }} /></Stack>
				<Stack direction="row" alignItems="center" spacing={.75} sx={{ mt: 1.5 }}>
					<Icon sx={{ color: 'text.secondary', fontSize: 18 }}>person_outline</Icon>
					<Typography variant="body2" color="text.secondary">{course.creator.firstName + ' ' + course.creator.lastName}</Typography>
				</Stack>
				<Typography
					variant="body2"
					sx={{
						textOverflow: 'ellipsis',
						overflow: 'hidden',
						whiteSpace: 'normal',
						display: '-webkit-box',
						WebkitLineClamp: '3',
						WebkitBoxOrient: 'vertical',
						mt: 2, color: 'text.secondary', lineHeight: 1.6 }}
				>
					{course.description || 'A shared course space for assignments, deadlines, and announcements.'}
				</Typography>
			</CardContent>
		</Card>
	);
};

export default CourseCard;
