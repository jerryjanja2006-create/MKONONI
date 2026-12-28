import { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Badge,
  Box,
  Button,
  IconButton,
  ListItemButton,
  Popover,
  Typography,
} from "@mui/material";
import ChevronRight from "@mui/icons-material/ChevronRight";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import NotificationsNoneOutlined from "@mui/icons-material/NotificationsNoneOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import ProfileDialog from "./ProfileDialog.jsx";

function DashboardTopbar({
  text,
  language,
  activePage,
  navigationItems,
  searchablePages,
  initials,
  profile,
  profileOpen,
  profileDialogKey,
  profileSaveError,
  profileLoadError,
  onOpenProfile,
  onCloseProfile,
  onSaveProfile,
  onSelectPage,
  onToggleLanguage,
  onLogout,
  onOpenMobileMenu,
}) {
  const searchInputRef = useRef(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const searchResults = normalizedSearch
    ? searchablePages.filter(({ page, terms }) =>
        [text.nav[page], ...terms].some((term) => term.toLowerCase().includes(normalizedSearch))
      )
    : searchablePages;

  const selectPage = (page) => {
    onSelectPage(page);
    setSearchQuery("");
    setSearchOpen(false);
  };

  useEffect(() => {
    const handleSearchShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  const handleSearchKeyDown = (event) => {
    if (event.key === "Enter" && searchResults.length > 0) {
      event.preventDefault();
      selectPage(searchResults[0].page);
      searchInputRef.current?.blur();
    } else if (event.key === "Escape") {
      setSearchQuery("");
      setSearchOpen(false);
      searchInputRef.current?.blur();
    }
  };

  return (
    <>
      <Box component="header" className="topbar">
        <Box className="topbar-left">
          <IconButton className="mobile-menu-button" onClick={onOpenMobileMenu} aria-label={text.openNavigation}>
            <MenuOutlined />
          </IconButton>
          <Box className="breadcrumb">
            <Typography>{text.workspace}</Typography>
            <ChevronRight />
            <Typography color="text.primary">{text.nav[activePage]}</Typography>
          </Box>
        </Box>
        <Box className="topbar-actions">
          <Box className={`search-container${searchOpen ? " search-open" : ""}`}>
            <Box className="search-box" onClick={() => {
              setSearchOpen(true);
              window.requestAnimationFrame(() => searchInputRef.current?.focus());
            }}>
              <SearchOutlined />
              <input
                ref={searchInputRef}
                type="text"
                aria-label={text.search}
                aria-autocomplete="list"
                aria-controls="dashboard-search-results"
                aria-expanded={searchOpen}
                placeholder={text.search}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
                onKeyDown={handleSearchKeyDown}
              />
              <span>Ctrl K</span>
            </Box>
            {searchOpen && (
              <Box className="search-results" id="dashboard-search-results" role="listbox">
                {searchResults.length > 0 ? searchResults.map((result) => {
                  const item = navigationItems.find(({ label }) => label === result.page);
                  return (
                    <ListItemButton
                      key={result.page}
                      component="button"
                      role="option"
                      className="search-result"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => selectPage(result.page)}
                    >
                      {item?.icon || <SettingsOutlined />}
                      <Box>
                        <Typography className="search-result-title">{text.nav[result.page]}</Typography>
                        <Typography className="search-result-description">{result.description[language]}</Typography>
                      </Box>
                    </ListItemButton>
                  );
                }) : (
                  <Typography className="search-empty" role="status">{text.searchNoResults}</Typography>
                )}
              </Box>
            )}
          </Box>
          <Button
            className="language-toggle"
            onClick={onToggleLanguage}
            aria-label={`Change language to ${text.language}`}
          >
            {text.language}
          </Button>
          <IconButton className="header-icon-button notification-header-button" aria-label={text.notifications} onClick={(event) => setNotificationAnchor(event.currentTarget)}>
            <Badge variant="dot" color="error"><NotificationsNoneOutlined /></Badge>
          </IconButton>
          <IconButton className="header-icon-button settings-header-button" aria-label={text.nav.Settings} onClick={() => selectPage("Settings")}>
            <SettingsOutlined />
          </IconButton>
          <IconButton className="header-icon-button" aria-label={text.signOut} title={text.signOut} onClick={onLogout}>
            <LogoutOutlined />
          </IconButton>
          <IconButton
            className="profile-trigger"
            onClick={onOpenProfile}
            aria-label={text.profile.editProfile}
            title={text.profile.editProfile}
          >
            <Avatar className="topbar-avatar" src={profile.avatar || undefined}>{initials}</Avatar>
          </IconButton>
        </Box>
      </Box>

      <ProfileDialog
        key={profileDialogKey}
        open={profileOpen}
        onClose={onCloseProfile}
        profile={profile}
        text={text.profile}
        loadError={profileLoadError}
        saveError={profileSaveError}
        onSaveProfile={onSaveProfile}
      />

      <Popover
        open={Boolean(notificationAnchor)}
        anchorEl={notificationAnchor}
        onClose={() => setNotificationAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { className: "notification-popover" } }}
      >
        <Box className="notification-heading">
          <Box>
            <Typography fontWeight={700}>{text.notifications}</Typography>
            <Typography variant="caption" color="text.secondary">{text.caughtUp}</Typography>
          </Box>
          <NotificationsNoneOutlined />
        </Box>
        <Box className="notification-empty">
          <Box className="notification-empty-icon"><NotificationsNoneOutlined /></Box>
          <Typography fontWeight={600}>{text.noNewNotifications}</Typography>
          <Typography variant="body2" color="text.secondary">{text.notificationDescription}</Typography>
        </Box>
      </Popover>
    </>
  );
}

export default DashboardTopbar;
