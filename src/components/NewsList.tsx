import { Box, Link, Typography } from '@mui/material';
import { NEWS_SOURCE_NAMES, NewsItem } from '../services/news';
import { formatDate } from '../services/bills';
import { useI18n } from '../i18n/I18nContext';
import { colors } from '../theme';

// Headlines with their source and date. Each opens the official page.
const NewsList = ({ items }: { items: NewsItem[] }) => {
  const { m } = useI18n();
  return (
    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {items.map((item) => (
        <Box component="li" key={item.url} sx={{ py: 1.5, borderBottom: `1px solid ${colors.border}` }}>
          <Link href={item.url} target="_blank" rel="noopener noreferrer" lang="en" dir="ltr" sx={{ fontWeight: 600 }}>
            {item.title}
          </Link>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
            <bdi>{NEWS_SOURCE_NAMES[item.source] ?? item.source}</bdi> · {formatDate(item.published, m.locale)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default NewsList;
