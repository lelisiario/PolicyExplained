import { Link as RouterLink } from 'react-router-dom';
import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Bill } from '../types/Legislation';
import { formatDate, ordinal } from '../services/bills';

interface LegislationCardProps {
  bill: Bill;
}

const STATUS_COLORS: Record<string, 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'> = {
  Introduced: 'default',
  'In Committee': 'info',
  'Passed House': 'primary',
  'Passed Senate': 'primary',
  'Sent to President': 'warning',
  'Became Law': 'success',
  Vetoed: 'error',
};

const LegislationCard = ({ bill }: LegislationCardProps) => {
  const action = bill.latest_action || bill.summary;
  const actionDate = bill.latest_action_date || bill.update_date;

  return (
    <Card variant="outlined" sx={{ mb: 2 }}>
      <CardActionArea component={RouterLink} to={`/legislation/${bill.id}`}>
        <CardContent>
          <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap', rowGap: 1 }}>
            <Chip label={bill.bill_number} size="small" sx={{ fontWeight: 'bold' }} />
            <Chip label={bill.status} size="small" color={STATUS_COLORS[bill.status] || 'default'} />
            <Chip label={bill.chamber} size="small" variant="outlined" />
            <Chip label={`${ordinal(bill.congress)} Congress`} size="small" variant="outlined" />
          </Stack>
          <Typography variant="h6" component="h3" sx={{ fontSize: '1.05rem', mb: 1 }}>
            {bill.title}
          </Typography>
          {action && (
            <Typography variant="body2" color="text.secondary">
              <strong>Latest action{actionDate ? ` (${formatDate(actionDate)})` : ''}:</strong> {action}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default LegislationCard;
