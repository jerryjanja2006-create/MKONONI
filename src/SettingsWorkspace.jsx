import { Box, Paper, Switch, Typography } from "@mui/material";

function SettingsWorkspace({ text, emailNotifications, setEmailNotifications, securityAlerts, setSecurityAlerts }) {
  return (
    <Box className="card-workspace">
      <Box className="workspace-heading">
        <Box>
          <Typography className="eyebrow">{text.preferences}</Typography>
          <Typography variant="h4" className="page-title">{text.nav.Settings}</Typography>
          <Typography className="page-description">{text.settingsDescription}</Typography>
        </Box>
      </Box>
      <Paper elevation={0} className="settings-panel">
        <Typography variant="h6" fontWeight={700}>{text.notifications}</Typography>
        <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
          {text.notificationSettings}
        </Typography>
        <Box className="setting-row">
          <Box>
            <Typography fontWeight={600}>{text.emailUpdates}</Typography>
            <Typography variant="body2" color="text.secondary">{text.emailDescription}</Typography>
          </Box>
          <Switch checked={emailNotifications} onChange={(event) => setEmailNotifications(event.target.checked)} />
        </Box>
        <Box className="setting-row">
          <Box>
            <Typography fontWeight={600}>{text.securityAlerts}</Typography>
            <Typography variant="body2" color="text.secondary">{text.securityDescription}</Typography>
          </Box>
          <Switch checked={securityAlerts} onChange={(event) => setSecurityAlerts(event.target.checked)} />
        </Box>
      </Paper>
    </Box>
  );
}

export default SettingsWorkspace;
