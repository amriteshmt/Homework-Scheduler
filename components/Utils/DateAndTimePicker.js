import DateAdapter from '@mui/lab/AdapterDateFns';

import { TextField, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
	LocalizationProvider,
	DateTimePicker,
	PickersDay,
	CalendarPickerSkeleton,
} from '@mui/lab';

const RenderDay = ({ day, DayComponentProps, highlightDays }) => {
	const theme = useTheme();
	const disabled = DayComponentProps.disabled;
	const freq = highlightDays[parseInt(day.getDate()) - 1];
	const isDark = theme.palette.mode === 'dark';
	const intensity = Math.min(Math.max(freq || 0, 0), 9);
	const color = intensity < 1
		? (isDark ? 'transparent' : 'transparent')
		: isDark
			? `rgba(139, 140, 255, ${0.14 + intensity * 0.055})`
			: `rgba(79, 70, 229, ${0.08 + intensity * 0.045})`;

	if (!disabled) {
		return (
			<Tooltip
				title={freq ? `${freq} existing assignments` : ''}
				placement="right"
				arrow
			>
				<PickersDay
					{...DayComponentProps}
					sx={{ bgcolor: color, border: intensity ? '1px solid' : '1px solid transparent', borderColor: intensity ? 'primary.main' : 'transparent', '&:hover': { bgcolor: intensity ? color : 'action.hover' } }}
				/>
			</Tooltip>
		);
	} else {
		return <PickersDay {...DayComponentProps} />;
	}
};

const Picker = ({
	date,
	onChange,
	onError,
	label,
	onMonthChange,
	highlightDays = [],
	isLoading = false,
	error,
}) => {
	const handleDateChange = newDate => {
		onChange(newDate);
	};

	const handleMonthChange = newDate => {
		if (onMonthChange) {
			onMonthChange(newDate);
		}
	};

	return (
		<LocalizationProvider dateAdapter={DateAdapter}>
			<DateTimePicker
				value={date}
				onChange={handleDateChange}
				renderInput={props => <TextField {...props} fullWidth error={error} />}
				label={label || 'Date and time picker'}
				minDate={new Date()}
				onYearChange={handleMonthChange}
				onMonthChange={handleMonthChange}
				renderDay={(day, _value, DayComponentProps) => (
					<RenderDay
						day={day}
						DayComponentProps={DayComponentProps}
						key={day.getDate()}
						highlightDays={highlightDays}
					/>
				)}
				desktopModeMediaQuery="@media (min-width:600px)"
				onError={onError ? onError : null}
			/>
		</LocalizationProvider>
	);
};

export default Picker;
