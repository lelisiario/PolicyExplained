import { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress, MenuItem, TextField, Typography } from '@mui/material';
import NewsList from '../components/NewsList';
import { NEWS_SOURCE_NAMES, NewsItem, NewsSource, fetchNews } from '../services/news';
import { useI18n } from '../i18n/I18nContext';
import { DEFAULT_LANGUAGE } from '../i18n/languages';

const SOURCES = Object.keys(NEWS_SOURCE_NAMES) as NewsSource[];

const NewsPage = () => {
  const { m, lang } = useI18n();
  const [source, setSource] = useState('');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<NewsItem[]>([]);
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchNews(source, page)
      .then((data) => {
        if (cancelled) return;
        setItems((old) => (page === 1 ? data.items : [...old, ...data.items]));
        setMore(data.more);
      })
      .catch(() => !cancelled && setError(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [source, page]);

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {m.news.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 1 }}>
        {m.news.intro}
      </Typography>
      {lang !== DEFAULT_LANGUAGE && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontStyle: 'italic' }}>
          {m.news.englishNote}
        </Typography>
      )}
      <TextField
        select
        size="small"
        label={m.news.source}
        value={source}
        slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}
        onChange={(e) => {
          setSource(e.target.value);
          setPage(1);
          setItems([]);
        }}
        sx={{ minWidth: 260, my: 2 }}
      >
        <MenuItem value="">{m.news.allSources}</MenuItem>
        {SOURCES.map((s) => (
          <MenuItem key={s} value={s}>
            {NEWS_SOURCE_NAMES[s]}
          </MenuItem>
        ))}
      </TextField>

      {error ? (
        <Alert severity="error">{m.news.error}</Alert>
      ) : !loading && items.length === 0 ? (
        <Alert severity="info">{m.news.empty}</Alert>
      ) : (
        <NewsList items={items} />
      )}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress aria-label={m.news.loading} />
        </Box>
      )}
      {!loading && !error && more && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Button variant="outlined" onClick={() => setPage((p) => p + 1)}>
            {m.news.more}
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default NewsPage;
