import { Link as RouterLink } from 'react-router-dom';
import { Avatar, Card, CardActionArea, CardContent, Stack, Typography } from '@mui/material';
import { Official } from '../types/Official';
import { partyLetter, seatLabel } from '../services/members';

interface OfficialCardProps {
  official: Official;
}

const OfficialCard = ({ official }: OfficialCardProps) => {
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardActionArea component={RouterLink} to={`/members/${official.id}`} sx={{ height: '100%' }}>
        <CardContent>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Avatar
              src={official.image_url || undefined}
              alt=""
              sx={{ width: 56, height: 56 }}
              imgProps={{ loading: 'lazy' }}
            >
              {official.name.charAt(0)}
            </Avatar>
            <div>
              <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 'bold', lineHeight: 1.3 }}>
                {official.name} ({partyLetter(official.party)})
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {seatLabel(official.chamber, official.state, official.district)}
              </Typography>
            </div>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default OfficialCard;
