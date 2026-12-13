import { Link as RouterLink } from 'react-router-dom';
import { Avatar, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
import { Official } from '../types/Official';
import { partyLetter, seatLabel } from '../services/members';
import { colors } from '../theme';
import { useI18n } from '../i18n/I18nContext';

interface OfficialCardProps {
  official: Official;
}

const OfficialCard = ({ official }: OfficialCardProps) => {
  const { m } = useI18n();
  return (
    <Card
      variant="outlined"
      sx={{ height: '100%', '&:hover': { boxShadow: '0 8px 20px rgba(11, 31, 58, 0.08)', transform: 'translateY(-1px)' } }}
    >
      <CardActionArea component={RouterLink} to={`/members/${official.id}`} sx={{ height: '100%' }}>
        <CardContent>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Avatar
              src={official.image_url || undefined}
              alt=""
              sx={{ width: 56, height: 56, backgroundColor: colors.navy, color: colors.goldLight, fontWeight: 700, border: `2px solid ${colors.goldTint}` }}
              imgProps={{ loading: 'lazy' }}
            >
              {official.name.charAt(0)}
            </Avatar>
            <div>
              <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 'bold', lineHeight: 1.3 }}>
                {official.name} ({partyLetter(official.party)})
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {seatLabel(official.chamber, official.state, official.district, m)}
              </Typography>
            </div>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default OfficialCard;
