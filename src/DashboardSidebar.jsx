import {
  Avatar,
  Box,
  Button,
  IconButton,
  ListItemButton,
  Typography,
} from "@mui/material";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import HelpOutline from "@mui/icons-material/HelpOutlineOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";

function DashboardSidebar({
  text,
  language,
  name,
  initials,
  profileImage,
  onOpenProfile,
  navigationItems,
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && <Box className="sidebar-backdrop" onClick={onCloseMobile} />}
      <Box
        component="aside"
        className={`dashboard-sidebar${mobileOpen ? " sidebar-open" : ""}${collapsed ? " sidebar-collapsed" : ""}`}
      >
        <Box className="brand-lockup">
          <Box className="brand-symbol">N</Box>
          <Box className="brand-copy">
            <Typography className="brand-name">NMB <span>mkononi</span></Typography>
            <Typography className="brand-caption">
              {language === "sw" ? "WEKEZA LEO, JENGA KESHO" : "YOUR INVEST, YOUR FUTURE"}
            </Typography>
          </Box>
          <IconButton
            className="sidebar-collapse-toggle"
            aria-label={collapsed ? text.expandSidebar : text.collapseSidebar}
            aria-expanded={!collapsed}
            title={collapsed ? text.expandSidebar : text.collapseSidebar}
            onClick={onToggleCollapsed}
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </IconButton>
          <IconButton className="mobile-sidebar-close" aria-label={text.closeNavigation} onClick={onCloseMobile}>
            <CloseOutlined />
          </IconButton>
        </Box>

        <Typography className="sidebar-label">{text.workspace}</Typography>
        <Box component="nav" className="sidebar-nav" aria-label={text.workspace}>
          {navigationItems.map((item) => (
            <ListItemButton
              component="button"
              key={item.label}
              selected={activePage === item.label}
              onClick={() => onSelectPage(item.label)}
              title={text.nav[item.label]}
              className="sidebar-link"
            >
              {item.icon}<span>{text.nav[item.label]}</span>
            </ListItemButton>
          ))}
          <ListItemButton
            component="button"
            selected={activePage === "Settings"}
            onClick={() => onSelectPage("Settings")}
            title={text.nav.Settings}
            className="sidebar-link"
          >
            <SettingsOutlined /><span>{text.nav.Settings}</span>
          </ListItemButton>
        </Box>

        <Box className="sidebar-bottom">
          <Box className="help-card">
            <Box className="help-card-top">
              <Box className="help-icon"><HelpOutline /></Box>
              <Typography className="help-card-badge">24/7</Typography>
            </Box>
            <Typography className="help-card-title" fontWeight={800}>{text.needHelp}</Typography>
            <Typography className="help-card-description" variant="body2">{text.teamHere}</Typography>
            <Button className="help-card-action" size="small">{text.helpCenter} <ChevronRight /></Button>
          </Box>
          <ListItemButton
            component="button"
            className="profile-row"
            onClick={onOpenProfile}
            aria-label={text.profile.editProfile}
          >
            <Box className="profile-avatar-wrap">
              <Avatar className="profile-avatar" src={profileImage || undefined}>{initials}</Avatar>
              <Box className="profile-status" aria-label="Online" />
            </Box>
            <Box className="profile-copy">
              <Typography fontWeight={700}>{name || text.welcomeBack}</Typography>
              <Typography variant="caption">{text.personalAccount}</Typography>
            </Box>
            <ChevronRight className="profile-chevron" />
          </ListItemButton>
        </Box>
      </Box>
    </>
  );
}

export default DashboardSidebar;
