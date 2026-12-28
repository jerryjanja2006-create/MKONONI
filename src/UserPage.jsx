import { useState } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import AssessmentOutlined from "@mui/icons-material/AssessmentOutlined";
import CreditCardOutlined from "@mui/icons-material/CreditCardOutlined";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import ExploreOutlined from "@mui/icons-material/ExploreOutlined";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import SwapHoriz from "@mui/icons-material/SwapHoriz";
import CardWorkspace from "./CardWorkspace.jsx";
import DashboardSidebar from "./DashboardSidebar.jsx";
import DashboardTopbar from "./DashboardTopbar.jsx";
import FinanceWorkspace from "./FinanceWorkspace.jsx";
import SettingsWorkspace from "./SettingsWorkspace.jsx";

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
    secureTitle: "Demo preview only",
    secureDescription: "Card details are not stored in this demo. Use a secure payment provider for real cards.",
    cardDetails: "Card details",
    cardInstructions: "Enter the details exactly as shown on your card.",
    nameOnCard: "Name on card",
    namePlaceholder: "e.g. Alex Morgan",
    cardCategory: "Card category",
    cardTypeHint: "Choose a card type to preview your card.",
    previousCardTypes: "Show previous card types",
    nextCardTypes: "Show more card types",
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
    saveCard: "Save this card for future payments (demo only)",
    missingCard: "Please complete all card details before continuing.",
    invalidCardNumber: "Enter a card number with 13 to 19 digits.",
    invalidExpiry: "Enter a valid future expiry date in MM/YY format.",
    invalidCvc: "Enter a security code with 3 or 4 digits.",
    cardSaved: "Demo only: card details were checked but not stored.",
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
    reports: {
      eyebrow: "YOUR ACCOUNT",
      dashboardTitle: "Reports",
      dashboardDescription: "A clear view of your recorded money in and money out.",
      loading: "Loading report analytics",
      dateRange: "Date range",
      today: "Today",
      thisWeek: "This week",
      thisMonth: "This month",
      lastMonth: "Last month",
      thisYear: "This year",
      customRange: "Custom range",
      fromDate: "From",
      toDate: "To",
      exportCsv: "Export CSV",
      exportPdf: "Download PDF",
      exporting: "Preparing your export...",
      csvExportDone: "CSV report downloaded.",
      pdfExportDone: "PDF report downloaded.",
      exportFailed: "The report could not be exported. Please try again.",
      selectedDateRange: "Selected date range",
      invalidDateRange: "Choose a valid custom date range. The start date must be on or before the end date.",
      financialOverview: "Financial overview",
      totalReceived: "Money received",
      totalTransfers: "Transfers",
      totalWithdrawals: "Withdrawals",
      totalCharges: "Recorded transfer and withdrawal fees",
      recordedOutflow: "Recorded outflow",
      netRecordedFlow: "Net recorded flow",
      netFlowDisclaimer: "This subtracts recorded transfers, withdrawals and their recorded fees from received payments. Transfers may be internal; this is not an expense or account-balance calculation.",
      recordedDataNote: "This app holds entries only for the current page session. It has no backend transaction/status feed or categorized expense records.",
      incomeCardTitle: "Money received",
      incomeCardDescription: "Received payments in the selected date range.",
      incomingTransactions: "Incoming transactions",
      latestReceived: "Most recent received",
      previousPeriod: "Previous comparable period",
      increase: "Up",
      decrease: "Down",
      vsPrevious: "vs previous period",
      noPreviousActivity: "No activity in the previous period",
      newActivity: "Activity this period; none in the previous period",
      outflowCardTitle: "Transfers and withdrawals",
      outflowCardDescription: "Recorded outgoing transactions; not necessarily expenses.",
      latestTransaction: "Most recent transaction",
      transfer: "Transfer",
      withdrawal: "Withdrawal",
      noTransactions: "No transactions",
      spendingBreakdown: "Spending breakdown",
      spendingBreakdownSubtitle: "Expense categories",
      expenseCategoriesUnavailable: "Expense categories are not tracked yet.",
      expenseCategoriesDescription: "This app records received payments, transfers and withdrawals only. Food, transport, shopping, bills, education and other spending cannot be calculated from these records.",
      cashFlowTrend: "Income vs recorded outflow",
      trendDescription: "Income and recorded outflow, grouped to fit the selected date range.",
      incomeLegend: "Received",
      outflowLegend: "Transfers + withdrawals",
      noTransactionsForRange: "No transactions in this date range.",
      trendAccessibleDescription: "Bar chart comparing received payments with recorded transfers and withdrawals.",
      trendDisclaimer: "Recorded outflow includes any entered fees but is not necessarily spending. No expense records are available.",
      weeklyActivity: "Weekly activity",
      activityDescription: "Daily totals across the last 7 days in the selected range.",
      activityVolume: "Transaction volume",
      transactionCount: "Transactions",
      mostActiveDay: "Most active day",
      noActivity: "No transaction activity in this period.",
      activityAccessibleDescription: "Daily transaction counts and amounts for up to the last seven days in the selected range.",
      recentTransactions: "Recent transactions",
      recentTransactionsDescription: "Latest recorded activity in this date range.",
      seeAllTransactions: "See all transactions",
      showFewer: "Show fewer",
      transactionDescription: "Description",
      transactionCategory: "Category",
      amount: "Amount",
      charge: "Fee",
      dateTime: "Date and time",
      status: "Status",
      statusUnavailable: "Status not provided",
      noTransactionsYet: "No transactions yet.",
      noTransactionsDescription: "Add a received payment, transfer or withdrawal to see it here.",
      addFirstRecord: "Record a payment",
    },
    receivedPayments: "Received payments",
    receivedPaymentsDescription: "Record and review money received into your account.",
    amountReceived: "Amount received",
    senderName: "Sender's name",
    senderAccount: "Sender's phone number/account",
    transactionReference: "Transaction ID/reference number",
    transactionDateTime: "Date and time",
    recipientAccount: "Recipient's account number",
    transactionDescription: "Transaction description",
    newBalance: "New account balance",
    addTransaction: "Add transaction",
    missingTransaction: "Please complete all transaction details before saving.",
    invalidTransaction: "Enter a valid transaction date and a positive amount. Charges and balances must be zero or more.",
    transactionSaved: "Received payment has been saved successfully.",
    transactionHistory: "Transaction history",
    noTransactions: "No received payments recorded yet.",
    backToReports: "Back to reports",
    senderAccountLabel: "Sender account",
    recipientAccountLabel: "Recipient account",
    moneyOut: "Money out",
    moneyTransferred: "Money Transferred",
    moneyWithdrawn: "Money Withdrawn",
    moneyOutDescription: "Record transferred money and cash withdrawals.",
    transferDateTime: "Transaction date and time",
    amountTransferred: "Amount transferred",
    recipientName: "Recipient's name",
    recipientAccountPhone: "Recipient's account or phone number",
    recipientBankNetwork: "Recipient's bank or mobile network",
    transferReference: "Transaction reference number",
    transferCharges: "Transfer charges",
    remainingBalance: "Remaining account balance",
    withdrawalDateTime: "Withdrawal date and time",
    amountWithdrawn: "Amount withdrawn",
    withdrawalMethod: "Withdrawal method or location",
    sourceAccountPhone: "Account or phone number",
    accountOrCardUsed: "Account or card used",
    withdrawalProvider: "Bank or mobile network",
    withdrawalReference: "Withdrawal reference number",
    withdrawalCharges: "Withdrawal charges",
    addTransfer: "Save transfer",
    addWithdrawal: "Save withdrawal",
    transferSaved: "Money transfer has been saved successfully.",
    withdrawalSaved: "Money withdrawal has been saved successfully.",
    transferHistory: "Transfer history",
    withdrawalHistory: "Withdrawal history",
    noTransfers: "No money transfers recorded yet.",
    noWithdrawals: "No withdrawals recorded yet.",
    needHelp: "Need a hand?",
    teamHere: "Our team is here to help.",
    helpCenter: "Visit help center",
    welcomeBack: "Welcome back",
    personalAccount: "Personal account",
    signOut: "Sign out",
    profile: {
      editProfile: "Edit your profile",
      title: "Your profile",
      eyebrow: "ACCOUNT DETAILS",
      close: "Close profile editor",
      photo: "Profile photo",
      photoHint: "JPG, PNG or WebP. Images are resized before saving.",
      uploadPhoto: "Upload photo",
      processingPhoto: "Preparing photo...",
      removePhoto: "Remove",
      fullName: "Full name",
      age: "Age",
      location: "Where you live",
      locationPlaceholder: "City or region",
      phone: "Phone number",
      occupation: "Occupation",
      about: "About you",
      storageNote: "Saved only in this browser on this device. Not uploaded or synced. This display name does not change your sign-in name.",
      cancel: "Cancel",
      save: "Save profile",
      nameRequired: "Enter a name to save your profile.",
      ageInvalid: "Enter an age between 1 and 120, or leave it blank.",
      unsupportedPhoto: "Choose a JPG, PNG or WebP image.",
      photoTooLarge: "Choose an image smaller than 8 MB.",
      photoProcessingFailed: "The image could not be prepared. Try another image.",
      loadError: "Saved profile data could not be read. Saving will replace the invalid data.",
      saveError: "The profile could not be saved in this browser. Check available storage and try again.",
    },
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
    secureTitle: "Onyesho la mfano pekee",
    secureDescription: "Taarifa za kadi hazihifadhiwi kwenye toleo hili. Tumia huduma salama ya malipo kwa kadi halisi.",
    cardDetails: "Taarifa za kadi",
    cardInstructions: "Weka taarifa kama zilivyo kwenye kadi yako.",
    nameOnCard: "Jina lililo kwenye kadi",
    namePlaceholder: "mf. Alex Morgan",
    cardCategory: "Aina ya kadi",
    cardTypeHint: "Chagua aina ya kadi ili kuona mwonekano wake.",
    previousCardTypes: "Onyesha aina za kadi zilizotangulia",
    nextCardTypes: "Onyesha aina zaidi za kadi",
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
    saveCard: "Hifadhi kadi hii kwa malipo yajayo (mfano pekee)",
    missingCard: "Tafadhali jaza taarifa zote za kadi kabla ya kuendelea.",
    invalidCardNumber: "Weka nambari ya kadi yenye tarakimu 13 hadi 19.",
    invalidExpiry: "Weka tarehe halali ya mwisho wa matumizi katika muundo wa MM/YY.",
    invalidCvc: "Weka nambari ya usalama yenye tarakimu 3 au 4.",
    cardSaved: "Toleo la mfano pekee: taarifa za kadi zimehakikiwa lakini hazijahifadhiwa.",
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
    reports: {
      eyebrow: "AKAUNTI YAKO",
      dashboardTitle: "Ripoti",
      dashboardDescription: "Muhtasari wa fedha ulizorekodi kuingia na kutoka.",
      loading: "Inapakia takwimu za ripoti",
      dateRange: "Kipindi cha tarehe",
      today: "Leo",
      thisWeek: "Wiki hii",
      thisMonth: "Mwezi huu",
      lastMonth: "Mwezi uliopita",
      thisYear: "Mwaka huu",
      customRange: "Kipindi maalum",
      fromDate: "Kuanzia",
      toDate: "Hadi",
      exportCsv: "Pakua CSV",
      exportPdf: "Pakua PDF",
      exporting: "Ripoti inatayarishwa...",
      csvExportDone: "Ripoti ya CSV imepakuliwa.",
      pdfExportDone: "Ripoti ya PDF imepakuliwa.",
      exportFailed: "Ripoti haikuweza kupakuliwa. Tafadhali jaribu tena.",
      selectedDateRange: "Kipindi kilichochaguliwa",
      invalidDateRange: "Chagua kipindi sahihi. Tarehe ya kuanza lazima iwe kabla au sawa na tarehe ya mwisho.",
      financialOverview: "Muhtasari wa fedha",
      totalReceived: "Fedha zilizopokelewa",
      totalTransfers: "Uhamisho",
      totalWithdrawals: "Fedha zilizotolewa",
      totalCharges: "Ada za uhamisho na utoaji zilizorekodiwa",
      recordedOutflow: "Jumla ya fedha zilizotoka",
      netRecordedFlow: "Salio la miamala iliyorekodiwa",
      netFlowDisclaimer: "Hii inatoa uhamisho, utoaji na ada zake zilizorekodiwa kwenye malipo yaliyopokelewa. Uhamisho unaweza kuwa wa ndani; hesabu hii si matumizi wala salio la akaunti.",
      recordedDataNote: "Taarifa zipo wakati ukurasa huu uko wazi pekee. Hakuna backend ya miamala/hali wala taarifa za matumizi zilizowekwa kwenye makundi.",
      incomeCardTitle: "Fedha zilizopokelewa",
      incomeCardDescription: "Malipo yaliyopokelewa katika kipindi hiki.",
      incomingTransactions: "Idadi ya malipo",
      latestReceived: "Malipo ya mwisho",
      previousPeriod: "Kipindi linganishi kilichopita",
      increase: "Ongezeko",
      decrease: "Punguzo",
      vsPrevious: "ikilinganishwa na kipindi kilichopita",
      noPreviousActivity: "Hakuna shughuli kwenye kipindi kilichopita",
      newActivity: "Kuna shughuli sasa; hakukuwa na shughuli kipindi kilichopita",
      outflowCardTitle: "Uhamisho na utoaji",
      outflowCardDescription: "Miamala iliyorekodiwa kutoka; si lazima iwe matumizi.",
      latestTransaction: "Muamala wa mwisho",
      transfer: "Uhamisho",
      withdrawal: "Utoaji",
      noTransactions: "Hakuna miamala",
      spendingBreakdown: "Mgawanyo wa matumizi",
      spendingBreakdownSubtitle: "Makundi ya matumizi",
      expenseCategoriesUnavailable: "Makundi ya matumizi bado hayarekodiwi.",
      expenseCategoriesDescription: "Programu hii hurekodi malipo yaliyopokelewa, uhamisho na utoaji pekee. Matumizi ya chakula, usafiri, manunuzi, bili, elimu na mengine hayawezi kuhesabiwa kutokana na taarifa hizi.",
      cashFlowTrend: "Mapato na fedha zilizotoka",
      trendDescription: "Mapato na fedha zilizotoka, zimepangwa kulingana na kipindi kilichochaguliwa.",
      incomeLegend: "Zilizopokelewa",
      outflowLegend: "Uhamisho + utoaji",
      noTransactionsForRange: "Hakuna miamala katika kipindi hiki.",
      trendAccessibleDescription: "Chati ya kulinganisha malipo yaliyopokelewa na uhamisho pamoja na utoaji uliorekodiwa.",
      trendDisclaimer: "Fedha zilizorekodiwa kutoka zinajumuisha ada zilizoingizwa lakini si lazima ziwe matumizi. Hakuna taarifa za matumizi.",
      weeklyActivity: "Shughuli za wiki",
      activityDescription: "Jumla za kila siku katika siku 7 za mwisho za kipindi hiki.",
      activityVolume: "Jumla ya miamala",
      transactionCount: "Miamala",
      mostActiveDay: "Siku yenye shughuli nyingi",
      noActivity: "Hakuna miamala katika kipindi hiki.",
      activityAccessibleDescription: "Idadi na kiasi cha miamala ya kila siku kwa hadi siku saba za mwisho za kipindi hiki.",
      recentTransactions: "Miamala ya hivi karibuni",
      recentTransactionsDescription: "Shughuli zilizorekodiwa hivi karibuni katika kipindi hiki.",
      seeAllTransactions: "Ona miamala yote",
      showFewer: "Onyesha machache",
      transactionDescription: "Maelezo",
      transactionCategory: "Aina",
      amount: "Kiasi",
      charge: "Ada",
      dateTime: "Tarehe na saa",
      status: "Hali",
      statusUnavailable: "Hali haijatolewa",
      noTransactionsYet: "Bado hakuna miamala.",
      noTransactionsDescription: "Ongeza malipo yaliyopokelewa, uhamisho au utoaji ili yaonekane hapa.",
      addFirstRecord: "Rekodi malipo",
    },
    receivedPayments: "Malipo yaliyopokelewa",
    receivedPaymentsDescription: "Rekodi na kagua fedha zilizopokelewa kwenye akaunti yako.",
    amountReceived: "Kiasi kilichopokelewa",
    senderName: "Jina la mtumaji",
    senderAccount: "Nambari ya simu/akaunti ya mtumaji",
    transactionReference: "Nambari ya kitambulisho/rejea ya muamala",
    transactionDateTime: "Tarehe na saa",
    recipientAccount: "Nambari ya akaunti ya mpokeaji",
    transactionDescription: "Maelezo ya muamala",
    newBalance: "Salio jipya la akaunti",
    addTransaction: "Rekodi muamala",
    missingTransaction: "Tafadhali jaza taarifa zote za muamala kabla ya kuhifadhi.",
    invalidTransaction: "Weka tarehe sahihi na kiasi kilicho zaidi ya sifuri. Ada na salio lazima viwe sifuri au zaidi.",
    transactionSaved: "Malipo yaliyopokelewa yamehifadhiwa kikamilifu.",
    transactionHistory: "Historia ya miamala",
    noTransactions: "Bado hakuna malipo yaliyopokelewa yaliyorekodiwa.",
    backToReports: "Rudi kwenye ripoti",
    senderAccountLabel: "Akaunti ya mtumaji",
    recipientAccountLabel: "Akaunti ya mpokeaji",
    moneyOut: "Fedha zilizotoka",
    moneyTransferred: "Fedha Zilizohamishwa",
    moneyWithdrawn: "Fedha Zilizotolewa",
    moneyOutDescription: "Rekodi uhamisho wa fedha na utoaji wa pesa.",
    transferDateTime: "Tarehe na saa ya muamala",
    amountTransferred: "Kiasi kilichohamishwa",
    recipientName: "Jina la mpokeaji",
    recipientAccountPhone: "Akaunti au nambari ya simu ya mpokeaji",
    recipientBankNetwork: "Benki au mtandao wa simu wa mpokeaji",
    transferReference: "Nambari ya rejea ya muamala",
    transferCharges: "Ada za uhamisho",
    remainingBalance: "Salio lililobaki akauntini",
    withdrawalDateTime: "Tarehe na saa ya utoaji",
    amountWithdrawn: "Kiasi kilichotolewa",
    withdrawalMethod: "Njia au mahali pa kutoa",
    sourceAccountPhone: "Akaunti au nambari ya simu",
    accountOrCardUsed: "Akaunti au kadi iliyotumika",
    withdrawalProvider: "Benki au mtandao wa simu",
    withdrawalReference: "Nambari ya rejea ya utoaji",
    withdrawalCharges: "Ada za utoaji",
    addTransfer: "Hifadhi uhamisho",
    addWithdrawal: "Hifadhi utoaji",
    transferSaved: "Uhamisho wa fedha umehifadhiwa kikamilifu.",
    withdrawalSaved: "Utoaji wa fedha umehifadhiwa kikamilifu.",
    transferHistory: "Historia ya uhamisho",
    withdrawalHistory: "Historia ya utoaji",
    noTransfers: "Bado hakuna uhamisho wa fedha ulioorekodiwa.",
    noWithdrawals: "Bado hakuna utoaji wa fedha ulioorekodiwa.",
    needHelp: "Unahitaji msaada?",
    teamHere: "Timu yetu iko hapa kukusaidia.",
    helpCenter: "Tembelea kituo cha msaada",
    welcomeBack: "Karibu tena",
    personalAccount: "Akaunti binafsi",
    signOut: "Toka",
    profile: {
      editProfile: "Hariri wasifu wako",
      title: "Wasifu wako",
      eyebrow: "TAARIFA ZA AKAUNTI",
      close: "Funga kihariri cha wasifu",
      photo: "Picha ya wasifu",
      photoHint: "JPG, PNG au WebP. Picha hupunguzwa ukubwa kabla ya kuhifadhiwa.",
      uploadPhoto: "Pakia picha",
      processingPhoto: "Inaandaa picha...",
      removePhoto: "Ondoa",
      fullName: "Jina kamili",
      age: "Umri",
      location: "Mahali unapoishi",
      locationPlaceholder: "Jiji au eneo",
      phone: "Nambari ya simu",
      occupation: "Kazi",
      about: "Kuhusu wewe",
      storageNote: "Huhifadhiwa kwenye kivinjari hiki tu, haupakiliwi wala kusawazishwa. Jina hili halibadilishi jina la kuingia.",
      cancel: "Ghairi",
      save: "Hifadhi wasifu",
      nameRequired: "Weka jina ili kuhifadhi wasifu wako.",
      ageInvalid: "Weka umri kati ya 1 na 120, au uache wazi.",
      unsupportedPhoto: "Chagua picha ya JPG, PNG au WebP.",
      photoTooLarge: "Chagua picha yenye ukubwa chini ya MB 8.",
      photoProcessingFailed: "Picha haikuweza kutayarishwa. Jaribu picha nyingine.",
      loadError: "Taarifa za wasifu hazikuweza kusomwa. Kuhifadhi kutabadilisha taarifa zilizoharibika.",
      saveError: "Wasifu haukuweza kuhifadhiwa kwenye kivinjari hiki. Hakikisha nafasi ya kuhifadhi ipo kisha ujaribu tena.",
    },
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
    terms: ["transfer", "withdrawal", "received", "sender", "miamala", "uhamisho", "malipo", "mtumaji"],
    description: { en: "Received payments and transaction details", sw: "Malipo yaliyopokelewa na taarifa za muamala" },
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

const emptyReceivedPayment = {
  amount: "",
  senderName: "",
  senderAccount: "",
  reference: "",
  dateTime: "",
  recipientAccount: "",
  description: "",
  balance: "",
};
const emptyTransfer = {
  dateTime: "",
  amount: "",
  recipientName: "",
  recipientAccount: "",
  recipientBank: "",
  reference: "",
  charges: "",
  balance: "",
};
const emptyWithdrawal = {
  dateTime: "",
  amount: "",
  method: "",
  account: "",
  reference: "",
  charges: "",
  balance: "",
};

const profileStorageKey = (name) => `mkononi.profile.${encodeURIComponent(name.trim().toLowerCase())}`;

function createDefaultProfile(name) {
  return {
    displayName: name,
    age: "",
    location: "",
    phone: "",
    occupation: "",
    about: "",
    avatar: "",
  };
}

function readProfile(name) {
  const saved = localStorage.getItem(profileStorageKey(name));
  if (!saved) return createDefaultProfile(name);

  const profile = JSON.parse(saved);
  if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
    throw new Error("Saved profile data has an invalid format.");
  }

  const stringValue = (value, fallback = "") => (
    typeof value === "string" ? value : fallback
  );
  const avatar = stringValue(profile.avatar);
  return {
    displayName: stringValue(profile.displayName, name),
    age: stringValue(profile.age, typeof profile.age === "number" ? String(profile.age) : ""),
    location: stringValue(profile.location),
    phone: stringValue(profile.phone),
    occupation: stringValue(profile.occupation),
    about: stringValue(profile.about),
    avatar: /^data:image\/(jpeg|png|webp);base64,/.test(avatar) ? avatar : "",
  };
}

function UserPage({ language, onToggleLanguage, name, onLogout }) {
  const text = pageText[language] || pageText.en;
  const [profileState, setProfileState] = useState(() => {
    try {
      return { profile: readProfile(name), loadError: false };
    } catch (error) {
      console.error("Profile data could not be loaded", error);
      return { profile: createDefaultProfile(name), loadError: true };
    }
  });
  const [profileSaveError, setProfileSaveError] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [profileDialogKey, setProfileDialogKey] = useState(0);
  const profile = profileState.profile;
  const profileName = profile.displayName || name;
  const initials = (profileName.trim() || name.trim() || "?")
    .split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const [accountName, setAccountName] = useState("");
  const [cardCategory, setCardCategory] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [date, setDate] = useState("");
  const [cvc, setCvc] = useState("");
  const [saveCard, setSaveCard] = useState(true);
  const [activePage, setActivePage] = useState("My Cards");
  const [notice, setNotice] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [receivedTransactions, setReceivedTransactions] = useState([]);
  const [transactionMode, setTransactionMode] = useState("received");
  const [moneyOutCategory, setMoneyOutCategory] = useState("transferred");
  const [transfers, setTransfers] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [transfer, setTransfer] = useState(emptyTransfer);
  const [withdrawal, setWithdrawal] = useState(emptyWithdrawal);
  const [receivedPayment, setReceivedPayment] = useState(emptyReceivedPayment);

  const openProfile = () => {
    setProfileDialogKey((current) => current + 1);
    setProfileDialogOpen(true);
  };

  const handleSaveProfile = (nextProfile) => {
    try {
      localStorage.setItem(profileStorageKey(name), JSON.stringify(nextProfile));
      setProfileState({ profile: nextProfile, loadError: false });
      setProfileSaveError(false);
      return true;
    } catch (error) {
      console.error("Profile data could not be saved", error);
      setProfileSaveError(true);
      return false;
    }
  };

  const bottomNavItems = [
    {
      id: "home",
      label: language === "sw" ? "Nyumbani" : "Home",
      icon: <HomeOutlined />,
      onClick: () => selectPage("Overview"),
    },
    {
      id: "cards",
      label: language === "sw" ? "Kadi" : "Cards",
      icon: <CreditCardOutlined />,
      onClick: () => selectPage("My Cards"),
    },
    {
      id: "pay",
      label: "Lipa Mkononi",
      icon: <SwapHoriz />,
      onClick: () => selectPage("Transactions", "moneyOut"),
      featured: true,
    },
    {
      id: "discover",
      label: language === "sw" ? "Gundua" : "Discover",
      icon: <ExploreOutlined />,
      onClick: () => selectPage("Reports"),
    },
  ];

  const handleAddCard = (event) => {
    // Keep the browser from reloading the page when the form is submitted.
    event.preventDefault();
    if (!accountName.trim() || !cardCategory || !cardNumber || !date.trim() || !cvc) {
      setNotice("missingCard");
      return;
    }
    if (cardNumber.length < 13 || cardNumber.length > 19) {
      setNotice("invalidCardNumber");
      return;
    }

    const [expiryMonth, expiryYear] = date.split("/").map(Number);
    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    if (
      date.length !== 5 ||
      !Number.isInteger(expiryMonth) ||
      !Number.isInteger(expiryYear) ||
      expiryMonth < 1 ||
      expiryMonth > 12 ||
      expiryYear < currentYear ||
      (expiryYear === currentYear && expiryMonth < now.getMonth() + 1)
    ) {
      setNotice("invalidExpiry");
      return;
    }
    if (cvc.length < 3 || cvc.length > 4) {
      setNotice("invalidCvc");
      return;
    }

    // This demo shows a confirmation; saving to an account needs a backend.
    setNotice("cardSaved");
  };

  const selectPage = (page, mode) => {
    setActivePage(page);
    if (page === "Transactions") setTransactionMode(mode || "received");
    setMobileMenuOpen(false);
    setNotice("");
  };

  const createChangeHandler = (setValue) => (field) => (event) =>
    setValue((current) => ({ ...current, [field]: event.target.value }));
  const createSaveHandler = (record, emptyRecord, setRecord, setRecords, successNotice) => (event) => {
    event.preventDefault();
    if (Object.values(record).some((value) => !value.trim())) {
      setNotice("missingTransaction");
      return;
    }
    const amount = Number(record.amount);
    const transactionDate = new Date(record.dateTime);
    const invalidExtraAmount = ["charges", "balance"].some((field) => (
      field in record && (!Number.isFinite(Number(record[field])) || Number(record[field]) < 0)
    ));
    if (!Number.isFinite(amount) || amount <= 0 || Number.isNaN(transactionDate.getTime()) || invalidExtraAmount) {
      setNotice("invalidTransaction");
      return;
    }

    setRecords((records) => [{ ...record, id: `${record.reference}-${Date.now()}` }, ...records]);
    setRecord(emptyRecord);
    setNotice(successNotice);
  };
  const handleReceivedPaymentChange = createChangeHandler(setReceivedPayment);
  const handleTransferChange = createChangeHandler(setTransfer);
  const handleWithdrawalChange = createChangeHandler(setWithdrawal);
  const handleAddReceivedPayment = createSaveHandler(
    receivedPayment, emptyReceivedPayment, setReceivedPayment, setReceivedTransactions, "transactionSaved",
  );
  const handleAddTransfer = createSaveHandler(transfer, emptyTransfer, setTransfer, setTransfers, "transferSaved");
  const handleAddWithdrawal = createSaveHandler(withdrawal, emptyWithdrawal, setWithdrawal, setWithdrawals, "withdrawalSaved");

  const transferTotal = transfers.reduce((sum, item) => sum + (Number.parseFloat(item.amount) || 0), 0);
  const withdrawalTotal = withdrawals.reduce((sum, item) => sum + (Number.parseFloat(item.amount) || 0), 0);
  const renderCurrentPage = () => {
    if (activePage === "Settings") {
      return (
        <SettingsWorkspace
          text={text}
          emailNotifications={emailNotifications}
          setEmailNotifications={setEmailNotifications}
          securityAlerts={securityAlerts}
          setSecurityAlerts={setSecurityAlerts}
        />
      );
    }
    if (activePage === "My Cards" || activePage === "Overview") {
      return (
        <CardWorkspace
          text={text}
          notice={notice}
          setNotice={setNotice}
          onSubmit={handleAddCard}
          onBack={() => selectPage("My Cards")}
          card={{
            name: accountName, setName: setAccountName,
            category: cardCategory, setCategory: setCardCategory,
            number: cardNumber, setNumber: setCardNumber,
            expiry: date, setExpiry: setDate,
            cvc, setCvc, saveCard, setSaveCard,
          }}
        />
      );
    }
    if (activePage === "Reports" || activePage === "Transactions") {
      return (
        <FinanceWorkspace
          view={activePage === "Reports" ? "reports" : transactionMode === "moneyOut" ? "moneyOut" : "received"}
          text={text}
          language={language}
          onSelectPage={selectPage}
          receivedTransactions={receivedTransactions}
          transferTotal={transferTotal}
          withdrawalTotal={withdrawalTotal}
          transfers={transfers}
          withdrawals={withdrawals}
          receivedPayment={receivedPayment}
          transfer={transfer}
          withdrawal={withdrawal}
          onReceivedChange={handleReceivedPaymentChange}
          onTransferChange={handleTransferChange}
          onWithdrawalChange={handleWithdrawalChange}
          onAddReceivedPayment={handleAddReceivedPayment}
          onAddTransfer={handleAddTransfer}
          onAddWithdrawal={handleAddWithdrawal}
          notice={notice}
          onDismissNotice={() => setNotice("")}
          moneyOutCategory={moneyOutCategory}
          onCategoryChange={setMoneyOutCategory}
        />
      );
    }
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
      <DashboardSidebar
        text={text}
        language={language}
        name={profileName}
        initials={initials}
        profileImage={profile.avatar}
        onOpenProfile={openProfile}
        navigationItems={navigationItems}
        activePage={activePage}
        onSelectPage={selectPage}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((value) => !value)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <Box className="dashboard-main">
        <DashboardTopbar
          key={activePage}
          text={text}
          language={language}
          activePage={activePage}
          navigationItems={navigationItems}
          searchablePages={searchablePages}
          initials={initials}
          profile={profile}
          profileOpen={profileDialogOpen}
          profileDialogKey={profileDialogKey}
          profileLoadError={profileState.loadError ? text.profile.loadError : ""}
          profileSaveError={profileSaveError ? text.profile.saveError : ""}
          onOpenProfile={openProfile}
          onCloseProfile={() => setProfileDialogOpen(false)}
          onSaveProfile={handleSaveProfile}
          onSelectPage={selectPage}
          onToggleLanguage={onToggleLanguage}
          onLogout={onLogout}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />
        <Box component="main" className="dashboard-content">
          {renderCurrentPage()}
          <Typography className="page-footer">© 2025 NMB Mkononi <span>•</span> {text.footer}</Typography>
        </Box>
      </Box>
      <Box component="nav" className="mobile-bottom-nav" aria-label="Quick navigation">
        {bottomNavItems.map((item) => {
          const active =
            (item.id === "home" && activePage === "Overview") ||
            (item.id === "cards" && activePage === "My Cards") ||
            (item.id === "pay" && activePage === "Transactions") ||
            (item.id === "discover" && activePage === "Reports");

          return (
            <Button
              key={item.id}
              type="button"
              className={`bottom-nav-item${active ? " bottom-nav-active" : ""}${item.featured ? " bottom-nav-featured" : ""}`}
              onClick={item.onClick}
              aria-current={active ? "page" : undefined}
            >
              <Box className="bottom-nav-icon">{item.icon}</Box>
              <Typography component="span" className="bottom-nav-label">{item.label}</Typography>
            </Button>
          );
        })}
      </Box>
    </Box>
  );
}

export default UserPage;
