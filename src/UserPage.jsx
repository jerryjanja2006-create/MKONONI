import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  ListItemButton,
  Paper,
  Popover,
  Stack,
  Switch,
  TextField,
  Typography
} from "@mui/material";
import AddCardOutlined from "@mui/icons-material/AddCardOutlined";
import AccountBalanceWalletOutlined from "@mui/icons-material/AccountBalanceWalletOutlined";
import AssessmentOutlined from "@mui/icons-material/AssessmentOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import CreditCardOutlined from "@mui/icons-material/CreditCardOutlined";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import LightbulbOutlined from "@mui/icons-material/LightbulbOutlined";
import HelpOutline from "@mui/icons-material/HelpOutlineOutlined";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import NotificationsNoneOutlined from "@mui/icons-material/NotificationsNoneOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import SwapHoriz from "@mui/icons-material/SwapHoriz";
import TrendingDownOutlined from "@mui/icons-material/TrendingDownOutlined";

const pageText = {
  en: {
    nav: {
      Overview: "Overview",
      "My Cards": "My Cards",
      Transactions: "Transactions",
      Reports: "Reports",
      Settings: "Settings",
    },
    language: "Kiswahili",
    workspace: "Workspace",
    paymentMethods: "PAYMENT METHODS",
    addNewCard: "Add a new card",
    addCardDescription: "Add a card to make your subscription payments simple and secure.",
    backToCards: "Back to cards",
    cardHolder: "CARD HOLDER",
    expires: "EXPIRES",
    yourName: "YOUR NAME",
    secureTitle: "Your details are protected",
    secureDescription: "Card information is encrypted and stored securely.",
    cardDetails: "Card details",
    cardInstructions: "Enter the details exactly as shown on your card.",
    nameOnCard: "Name on card",
    namePlaceholder: "e.g. Alex Morgan",
    cardCategory: "Card category",
    selectCardCategory: "Select a card category",
    cardTypes: {
      debit: "Debit card",
      virtual: "Virtual card",
      credit: "Credit card",
      prepaid: "Prepaid card",
    },
    cardNumber: "Card number",
    cardNumberPlaceholder: "0000 0000 0000 0000",
    expiryDate: "Expiry date",
    securityCode: "Security code",
    saveCard: "Save this card for future payments",
    missingCard: "Please complete all card details before continuing.",
    cardSaved: "Your card details have been submitted successfully.",
    addCardButton: "Add card",
    terms: "By continuing, you agree to our card payment terms.",
    preferences: "PREFERENCES",
    settingsDescription: "Manage your account notifications and preferences.",
    notifications: "Notifications",
    notificationSettings: "Choose which updates you would like to receive.",
    emailUpdates: "Email updates",
    emailDescription: "Subscription and payment updates by email",
    securityAlerts: "Security alerts",
    securityDescription: "Important sign-in and account activity alerts",
    yourAccount: "YOUR ACCOUNT",
    comingSoon: "This section will be available soon.",
    activity: "Your {page} activity will appear here.",
    reportDescription: "A clear snapshot of your money in, money out, and monthly spending.",
    reportIncome: "Income",
    reportIncomeDetail: "Money received",
    reportMoneyOut: "Money out",
    reportMoneyOutDetail: "Transfers and withdrawals",
    reportDebts: "Your debts",
    reportDebtsDetail: "Outstanding balances",
    reportExpenses: "Expenses",
    reportExpensesDetail: "Total spending",
    reportMonthly: "Monthly expenses",
    reportMonthlyDetail: "Spending this month",
    reportHighlights: "Key highlights",
    reportHighlightsDetail: "Your financial overview",
    noRecords: "No records yet",
    noHighlights: "There is no activity to highlight yet.",
    reportHint: "Your summary will appear here as you record income and expenses.",
    needHelp: "Need a hand?",
    teamHere: "Our team is here to help.",
    helpCenter: "Visit help center",
    welcomeBack: "Welcome back",
    personalAccount: "Personal account",
    signOut: "Sign out",
    search: "Search...",
    searchNoResults: "No matching pages",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    collapseSidebar: "Collapse sidebar",
    expandSidebar: "Expand sidebar",
    noNewNotifications: "No new notifications",
    caughtUp: "You're all caught up",
    notificationDescription: "We'll let you know when there's an update.",
    footer: "Secure banking, made simple",
  },
  sw: {
    nav: {
      Overview: "Muhtasari",
      "My Cards": "Kadi zangu",
      Transactions: "Miamala",
      Reports: "Ripoti",
      Settings: "Mipangilio",
    },
    language: "English",
    workspace: "Dashibodi",
    paymentMethods: "NJIA ZA MALIPO",
    addNewCard: "Ongeza kadi mpya",
    addCardDescription: "Ongeza kadi ili kurahisisha malipo ya usajili wako kwa usalama.",
    backToCards: "Rudi kwenye kadi",
    cardHolder: "MWENYE KADI",
    expires: "INAISHA",
    yourName: "JINA LAKO",
    secureTitle: "Taarifa zako zinalindwa",
    secureDescription: "Taarifa za kadi husimbwa na kuhifadhiwa kwa usalama.",
    cardDetails: "Taarifa za kadi",
    cardInstructions: "Weka taarifa kama zilivyo kwenye kadi yako.",
    nameOnCard: "Jina lililo kwenye kadi",
    namePlaceholder: "mf. Alex Morgan",
    cardCategory: "Aina ya kadi",
    selectCardCategory: "Chagua aina ya kadi",
    cardTypes: {
      debit: "Kadi ya benki (Debit)",
      virtual: "Kadi pepe (Virtual)",
      credit: "Kadi ya mkopo (Credit)",
      prepaid: "Kadi ya malipo ya awali (Prepaid)",
    },
    cardNumber: "Nambari ya kadi",
    cardNumberPlaceholder: "0000 0000 0000 0000",
    expiryDate: "Tarehe ya mwisho",
    securityCode: "Nambari ya usalama",
    saveCard: "Hifadhi kadi hii kwa malipo yajayo",
    missingCard: "Tafadhali jaza taarifa zote za kadi kabla ya kuendelea.",
    cardSaved: "Taarifa za kadi zimetumwa kikamilifu.",
    addCardButton: "Ongeza kadi",
    terms: "Kwa kuendelea, unakubali masharti yetu ya malipo kwa kadi.",
    preferences: "MAPENDELEO",
    settingsDescription: "Dhibiti arifa na mapendeleo ya akaunti yako.",
    notifications: "Arifa",
    notificationSettings: "Chagua masasisho unayotaka kupokea.",
    emailUpdates: "Masasisho kwa barua pepe",
    emailDescription: "Masasisho ya usajili na malipo kwa barua pepe",
    securityAlerts: "Arifa za usalama",
    securityDescription: "Arifa muhimu za kuingia na shughuli za akaunti",
    yourAccount: "AKAUNTI YAKO",
    comingSoon: "Sehemu hii itapatikana hivi karibuni.",
    activity: "Shughuli zako za {page} zitaonekana hapa.",
    reportDescription: "Muhtasari wa mapato, fedha zilizotoka na matumizi ya kila mwezi.",
    reportIncome: "Mapato",
    reportIncomeDetail: "Fedha ulizopokea",
    reportMoneyOut: "Fedha zilizotoka",
    reportMoneyOutDetail: "Uhamisho na utoaji wa fedha",
    reportDebts: "Madeni yako",
    reportDebtsDetail: "Salio la madeni",
    reportExpenses: "Matumizi",
    reportExpensesDetail: "Jumla ya matumizi",
    reportMonthly: "Matumizi ya mwezi",
    reportMonthlyDetail: "Matumizi ya mwezi huu",
    reportHighlights: "Mambo muhimu",
    reportHighlightsDetail: "Muhtasari wa hali yako ya kifedha",
    noRecords: "Bado hakuna taarifa",
    noHighlights: "Bado hakuna shughuli za kuonyesha.",
    reportHint: "Muhtasari wako utaonekana hapa utakaporekodi mapato na matumizi.",
    needHelp: "Unahitaji msaada?",
    teamHere: "Timu yetu iko hapa kukusaidia.",
    helpCenter: "Tembelea kituo cha msaada",
    welcomeBack: "Karibu tena",
    personalAccount: "Akaunti binafsi",
    signOut: "Toka",
    search: "Tafuta...",
    searchNoResults: "Hakuna kurasa zinazolingana",
    openNavigation: "Fungua menyu ya urambazaji",
    closeNavigation: "Funga menyu ya urambazaji",
    collapseSidebar: "Funga menyu ya pembeni",
    expandSidebar: "Panua menyu ya pembeni",
    noNewNotifications: "Hakuna arifa mpya",
    caughtUp: "Umesoma arifa zote",
    notificationDescription: "Tutakujulisha kutakapokuwa na taarifa mpya.",
    footer: "Huduma za benki salama na rahisi",
  },
};

const navigationItems = [
  { label: "Overview", icon: <DashboardOutlined /> },
  { label: "My Cards", icon: <CreditCardOutlined /> },
  { label: "Transactions", icon: <SwapHoriz /> },
  { label: "Reports", icon: <AssessmentOutlined /> }
];

const searchablePages = [
  {
    page: "Overview",
    terms: ["dashboard", "home", "muhtasari", "nyumbani"],
    description: { en: "Account dashboard", sw: "Dashibodi ya akaunti" },
  },
  {
    page: "My Cards",
    terms: ["card", "cards", "payment", "payments", "kadi", "malipo"],
    description: { en: "Cards and payment methods", sw: "Kadi na njia za malipo" },
  },
  {
    page: "Transactions",
    terms: ["transfer", "withdrawal", "miamala", "uhamisho"],
    description: { en: "Transfers and withdrawals", sw: "Uhamisho na utoaji wa fedha" },
  },
  {
    page: "Reports",
    terms: ["income", "expenses", "spending", "ripoti", "mapato", "matumizi"],
    description: { en: "Income and spending reports", sw: "Ripoti za mapato na matumizi" },
  },
  {
    page: "Settings",
    terms: ["notifications", "preferences", "security", "alerts", "arifa", "mipangilio"],
    description: { en: "Notifications and preferences", sw: "Arifa na mapendeleo" },
  },
];

function UserPage({ language, onToggleLanguage, name, onLogout }) {
  const text = pageText[language] || pageText.en;
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const searchInputRef = useRef(null);
  // Each state value keeps a form input or a small piece of UI state up to date.
  const [accountName, setAccountName] = useState("");
  const [cardCategory, setCardCategory] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [date, setDate] = useState("");
  const [cvc, setCvc] = useState("");
  const [saveCard, setSaveCard] = useState(true);
  const [activePage, setActivePage] = useState("My Cards");
  const [notice, setNotice] = useState("");
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const searchResults = normalizedSearch
    ? searchablePages.filter(({ page, terms }) =>
        [text.nav[page], ...terms].some((term) => term.toLowerCase().includes(normalizedSearch))
      )
    : searchablePages;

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

  const handleAddCard = (event) => {
    // Keep the browser from reloading the page when the form is submitted.
    event.preventDefault();
    if (!accountName.trim() || !cardCategory || !cardNumber || !date.trim() || !cvc) {
      setNotice("missingCard");
      return;
    }

    // This demo shows a confirmation; saving to an account needs a backend.
    setNotice("cardSaved");
  };

  const selectPage = (page) => {
    setActivePage(page);
    // Close the slide-out menu after a choice on smaller screens.
    setMobileMenuOpen(false);
    setNotice("");
    setSearchQuery("");
    setSearchOpen(false);
  };

  const focusSearch = () => {
    setSearchOpen(true);
    window.requestAnimationFrame(() => searchInputRef.current?.focus());
  };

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
  

  const renderCardForm = () => (
    <Box className="card-workspace">
      <Box className="workspace-heading">
        <Box>
          <Typography className="eyebrow">{text.paymentMethods}</Typography>
          <Typography variant="h4" className="page-title">{text.addNewCard}</Typography>
          <Typography className="page-description">
            {text.addCardDescription}
          </Typography>
        </Box>
        <Button className="back-button" onClick={() => selectPage("My Cards")}>
          <ChevronRight className="back-chevron" /> {text.backToCards}
        </Button>
      </Box>

      <Paper elevation={0} className="add-card-panel">
        <Box className="card-preview-column">
          <Box className="card-preview">
            <Box className="card-preview-top">
              <Box className="chip-mark" aria-hidden="true"><span /><span /></Box>
              <Box className="card-brand-lockup">
                <Typography className="card-brand">NMB <span>MKONONI</span></Typography>
                {cardCategory && (
                  <Typography className="card-category-badge">
                    {text.cardTypes[cardCategory]}
                  </Typography>
                )}
              </Box>
            </Box>
            <Typography className="preview-number">
              {cardNumber
                ? `••••  ••••  ••••  ${cardNumber.slice(-4)}`
                : "••••  ••••  ••••  ••••"}
            </Typography>
            <Box className="preview-details">
              <Box>
                <Typography className="preview-label">{text.cardHolder}</Typography>
                <Typography className="preview-value">{accountName || text.yourName}</Typography>
              </Box>
              <Box>
                <Typography className="preview-label">{text.expires}</Typography>
                <Typography className="preview-value">{date || "MM/YY"}</Typography>
              </Box>
              <Typography className="mastercard-mark" aria-label="Card network">
                <span /><span />
              </Typography>
            </Box>
          </Box>

          <Box className="secure-note">
            <Box className="secure-icon">✓</Box>
            <Box>
              <Typography fontWeight={700}>{text.secureTitle}</Typography>
              <Typography variant="body2" color="text.secondary">
                {text.secureDescription}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box component="form" onSubmit={handleAddCard} className="card-form">
          <Box className="form-heading">
            <Typography variant="h6" fontWeight={700}>{text.cardDetails}</Typography>
            <Typography variant="body2" color="text.secondary">
              {text.cardInstructions}
            </Typography>
          </Box>
          <Stack spacing={2.25}>
            <TextField
              fullWidth
              label={text.nameOnCard}
              placeholder={text.namePlaceholder}
              value={accountName}
              onChange={(event) => setAccountName(event.target.value)}
              autoComplete="cc-name"
            />
            <Box className="card-category-field">
              <label htmlFor="card-category">{text.cardCategory}</label>
              <select
                id="card-category"
                value={cardCategory}
                onChange={(event) => setCardCategory(event.target.value)}
              >
                <option value="" disabled>{text.selectCardCategory}</option>
                {Object.entries(text.cardTypes).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </Box>
            {/* Display spaces in groups while keeping only the digits in state. */}
            <TextField
              fullWidth
              label={text.cardNumber}
              placeholder={text.cardNumberPlaceholder}
              value={cardNumber.replace(/(\d{4})(?=\d)/g, "$1 ")}
              onChange={(event) => setCardNumber(event.target.value.replace(/\D/g, "").slice(0, 19))}
              slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "cc-number" } }}
            />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                label={text.expiryDate}
                placeholder="MM/YY"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                slotProps={{ htmlInput: { autoComplete: "cc-exp" } }}
              />
              <TextField
                fullWidth
                label={text.securityCode}
                placeholder="CVC"
                type="password"
                value={cvc}
                onChange={(event) => setCvc(event.target.value.replace(/\D/g, "").slice(0, 4))}
                slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "cc-csc" } }}
              />
            </Stack>
            <FormControlLabel
              control={
                <Checkbox
                  checked={saveCard}
                  onChange={(event) => setSaveCard(event.target.checked)}
                  sx={{ color: "#126b58", "&.Mui-checked": { color: "#126b58" } }}
                />
              }
              label={text.saveCard}
              className="save-card-option"
            />
            {notice && (
              <Alert severity={notice === "cardSaved" ? "success" : "error"} onClose={() => setNotice("")}>
                {notice === "cardSaved" ? text.cardSaved : text.missingCard}
              </Alert>
            )}
            <Button type="submit" fullWidth variant="contained" className="add-card-button">
              <AddCardOutlined /> {text.addCardButton}
            </Button>
            <Typography className="terms-note">
              {text.terms}
            </Typography>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );

  const renderSettings = () => (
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

  const renderReports = () => {
    const reportCards = [
      { title: text.reportIncome, detail: text.reportIncomeDetail, icon: <AccountBalanceWalletOutlined />, style: "income" },
      { title: text.reportMoneyOut, detail: text.reportMoneyOutDetail, icon: <TrendingDownOutlined />, style: "money-out" },
      { title: text.reportDebts, detail: text.reportDebtsDetail, icon: <CreditCardOutlined />, style: "debts" },
      { title: text.reportExpenses, detail: text.reportExpensesDetail, icon: <PaymentsOutlined />, style: "expenses" },
      { title: text.reportMonthly, detail: text.reportMonthlyDetail, icon: <CalendarMonthOutlined />, style: "monthly" },
    ];

    return (
      <Box className="card-workspace">
        <Box className="workspace-heading">
          <Box>
            <Typography className="eyebrow">{text.yourAccount}</Typography>
            <Typography variant="h4" className="page-title">{text.nav.Reports}</Typography>
            <Typography className="page-description">{text.reportDescription}</Typography>
          </Box>
        </Box>
        <Box className="reports-grid">
          {reportCards.map((card) => (
            <Paper key={card.style} elevation={0} className={`report-card report-card-${card.style}`}>
              <Box className="report-card-top">
                <Box className="report-card-icon">{card.icon}</Box>
                <Typography className="report-card-detail">{card.detail}</Typography>
              </Box>
              <Typography className="report-card-title">{card.title}</Typography>
              <Typography className="report-card-value">TSh 0</Typography>
              <Typography className="report-card-note">{text.noRecords}</Typography>
            </Paper>
          ))}
          <Paper elevation={0} className="report-card report-card-highlights">
            <Box className="report-card-top">
              <Box className="report-card-icon"><LightbulbOutlined /></Box>
              <Typography className="report-card-detail">{text.reportHighlightsDetail}</Typography>
            </Box>
            <Typography className="report-card-title">{text.reportHighlights}</Typography>
            <Typography className="report-highlight-message">{text.noHighlights}</Typography>
            <Typography className="report-card-note">{text.reportHint}</Typography>
          </Paper>
        </Box>
      </Box>
    );
  };

  const renderCurrentPage = () => {
    if (activePage === "Settings") return renderSettings();
    if (activePage === "My Cards" || activePage === "Overview") return renderCardForm();
    if (activePage === "Reports") return renderReports();
    return (
      <Box className="card-workspace">
        <Box className="workspace-heading">
          <Box>
            <Typography className="eyebrow">{text.yourAccount}</Typography>
            <Typography variant="h4" className="page-title">{text.nav[activePage]}</Typography>
            <Typography className="page-description">{text.comingSoon}</Typography>
          </Box>
        </Box>
        <Paper elevation={0} className="settings-panel">
          <Typography color="text.secondary">
            {text.activity.replace("{page}", text.nav[activePage].toLowerCase())}
          </Typography>
        </Paper>
      </Box>
    );
  };

  return (
    <Box className="dashboard-shell">
      {mobileMenuOpen && <Box className="sidebar-backdrop" onClick={() => setMobileMenuOpen(false)} />}
      <Box
        component="aside"
        className={`dashboard-sidebar${mobileMenuOpen ? " sidebar-open" : ""}${sidebarCollapsed ? " sidebar-collapsed" : ""}`}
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
            aria-label={sidebarCollapsed ? text.expandSidebar : text.collapseSidebar}
            aria-expanded={!sidebarCollapsed}
            title={sidebarCollapsed ? text.expandSidebar : text.collapseSidebar}
            onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
          >
            {sidebarCollapsed ? <ChevronRight /> : <ChevronLeft />}
          </IconButton>
          <IconButton
            className="mobile-sidebar-close"
            aria-label={text.closeNavigation}
            onClick={() => setMobileMenuOpen(false)}
          >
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
              onClick={() => selectPage(item.label)}
              title={text.nav[item.label]}
              className="sidebar-link"
            >
              {item.icon}<span>{text.nav[item.label]}</span>
            </ListItemButton>
          ))}
          <ListItemButton
            component="button"
            selected={activePage === "Settings"}
            onClick={() => selectPage("Settings")}
            title={text.nav.Settings}
            className="sidebar-link"
          >
            <SettingsOutlined /><span>{text.nav.Settings}</span>
          </ListItemButton>
        </Box>
        <Box className="sidebar-bottom">
          <Box className="help-card">
            <Box className="help-icon"><HelpOutline /></Box>
            <Typography fontWeight={700}>{text.needHelp}</Typography>
            <Typography variant="body2">{text.teamHere}</Typography>
            <Button size="small">{text.helpCenter} <ChevronRight /></Button>
          </Box>
          <Box className="profile-row">
            <Avatar className="profile-avatar">{initials}</Avatar>
            <Box className="profile-copy">
              <Typography fontWeight={700}>{name || text.welcomeBack}</Typography>
              <Typography variant="caption">{text.personalAccount}</Typography>
            </Box>
            <ChevronRight className="profile-chevron" />
          </Box>
        </Box>
      </Box>

      <Box className="dashboard-main">
        <Box component="header" className="topbar">
          <Box className="topbar-left">
            <IconButton className="mobile-menu-button" onClick={() => setMobileMenuOpen(true)} aria-label={text.openNavigation}>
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
              <Box className="search-box" onClick={focusSearch}>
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
                    const item = navigationItems.find((navigationItem) => navigationItem.label === result.page);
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
                          <Typography className="search-result-description">
                            {result.description[language]}
                          </Typography>
                        </Box>
                      </ListItemButton>
                    );
                  }) : (
                    <Typography className="search-empty" role="status">
                      {text.searchNoResults}
                    </Typography>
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
            {/* The clicked button anchors the popover; null means it is closed. */}
            <IconButton
              className="header-icon-button"
              aria-label={text.notifications}
              onClick={(event) => setNotificationAnchor(event.currentTarget)}
            >
              <Badge variant="dot" color="error"><NotificationsNoneOutlined /></Badge>
            </IconButton>
            <IconButton className="header-icon-button settings-header-button" aria-label={text.nav.Settings} onClick={() => selectPage("Settings")}>
              <SettingsOutlined />
            </IconButton>
            <IconButton className="header-icon-button" aria-label={text.signOut} title={text.signOut} onClick={onLogout}>
              <LogoutOutlined />
            </IconButton>
            <Avatar className="topbar-avatar">{initials}</Avatar>
          </Box>
        </Box>
        <Box component="main" className="dashboard-content">
          {renderCurrentPage()}
          <Typography className="page-footer">© 2025 NMB Mkononi <span>•</span> {text.footer}</Typography>
        </Box>
      </Box>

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
    </Box>
  );
}

export default UserPage;
