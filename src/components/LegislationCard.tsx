import { Link as RouterLink } from 'react-router-dom';
import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Bill } from '../types/Legislation';
import { formatDate } from '../services/bills';
import { statusStyle } from '../theme';
import { useI18n, label } from '../i18n/I18nContext';
import { colonFor } from '../i18n/languages';

interface LegislationCardProps {
  bill: Bill;
}

const LegislationCard = ({ bill }: LegislationCardProps) => {
  const action = bill.latest_action || bill.summary;
  const actionDate = bill.latest_action_date || bill.update_date;
  const status = statusStyle(bill.status);
  const { m, lang } = useI18n();

  return (
    <Card
      variant="outlined"
      sx={{
        mb: 2,
        borderLeft: `4px solid ${status.edge}`,
        '&:hover': { boxShadow: '0 6px 18px rgba(11, 31, 58, 0.08)', transform: 'translateY(-1px)' },
      }}
    >
      <CardActionArea component={RouterLink} to={`/legislation/${bill.id}`}>
        <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
          <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap', rowGap: 1 }}>
            <Chip label={bill.bill_number} size="small" sx={{ fontWeight: 700 }} />
            <Chip label={label(m.statuses, bill.status)} size="small" sx={{ backgroundColor: status.bg, color: status.fg }} />
            <Chip label={label(m.chambers, bill.chamber)} size="small" variant="outlined" />
            <Chip label={m.bills.congress(bill.congress)} size="small" variant="outlined" />
          </Stack>
          <Typography variant="h6" component="h3" sx={{ fontSize: '1.08rem', fontWeight: 700, lineHeight: 1.35, mb: 1 }} dir="auto">
            {bill.title}
          </Typography>
          {action && (
            <Typography variant="body2" color="text.secondary">
              <strong>{actionDate ? m.bills.latestActionOn(formatDate(actionDate, m.locale)) : m.bills.latestAction}{colonFor(lang)}</strong> <bdi>{action}</bdi>
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default LegislationCard;
