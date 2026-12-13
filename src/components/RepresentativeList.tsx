import { Box, Stack } from '@mui/material';
import OfficialCard from './OfficialCard';
import TrackButton from './TrackButton';
import { Official } from '../types/Official';

// Your House member and two senators, each with a Track button.
const RepresentativeList = ({ members }: { members: Official[] }) => (
  <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}>
    {members.map((m) => (
      <Stack key={m.id} spacing={1} sx={{ alignItems: 'flex-start' }}>
        <Box sx={{ width: '100%' }}>
          <OfficialCard official={m} />
        </Box>
        <TrackButton type="member" id={m.id} />
      </Stack>
    ))}
  </Box>
);

export default RepresentativeList;
