import { useState } from 'react';
import { Button, Dialog, DialogContent, DialogTitle, Typography } from '@mui/material';
import OutlinedFlagIcon from '@mui/icons-material/OutlinedFlag';
import { useI18n } from '../i18n/I18nContext';
import ReportForm from './ReportForm';

// "Report a mistake" button that opens the report form in a dialog.
const ReportButton = ({ billId }: { billId?: string }) => {
  const { m } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outlined" size="small" startIcon={<OutlinedFlagIcon aria-hidden />} onClick={() => setOpen(true)}>
        {m.report.button}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm" aria-labelledby="report-dialog-title">
        <DialogTitle id="report-dialog-title">{m.report.title}</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {m.report.intro}
          </Typography>
          {open && <ReportForm billId={billId} onCancel={() => setOpen(false)} autoFocus />}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ReportButton;
