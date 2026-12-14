import { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { colors } from '../theme';
import { useI18n } from '../i18n/I18nContext';

interface FeatureCardProps {
  to: string;
  title: string;
  text: string;
  icon?: ReactNode;
  linkText?: string;
}

// A rounded card with a navy icon tile, a short description and a gold "go" link.
const FeatureCard = ({ to, title, text, icon, linkText }: FeatureCardProps) => {
  const { m } = useI18n();
  return (
  <Card
    variant="outlined"
    sx={{
      height: '100%',
      '&:hover': { boxShadow: '0 10px 24px rgba(11, 31, 58, 0.10)', transform: 'translateY(-2px)', borderColor: colors.creamBorder },
    }}
  >
    <CardActionArea component={RouterLink} to={to} sx={{ height: '100%', alignItems: 'stretch' }}>
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {icon && (
          <Box
            aria-hidden
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              backgroundColor: colors.navy,
              color: colors.goldLight,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            {icon}
          </Box>
        )}
        <Typography variant="h6" component="h2" sx={{ mb: 0.75 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, lineHeight: 1.6 }}>
          {text}
        </Typography>
        <Box
          component="span"
          sx={{ mt: 2, display: 'inline-flex', alignItems: 'center', gap: 0.5, color: colors.goldDark, fontWeight: 600, fontSize: '0.9rem' }}
        >
          {linkText ?? m.common.go}
          <ArrowForwardIcon className="pe-flip-rtl" sx={{ fontSize: 18 }} />
        </Box>
      </CardContent>
    </CardActionArea>
  </Card>
  );
};

export default FeatureCard;
