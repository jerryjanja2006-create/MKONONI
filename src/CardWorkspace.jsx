import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddCardOutlined from "@mui/icons-material/AddCardOutlined";
import AccountBalanceWalletOutlined from "@mui/icons-material/AccountBalanceWalletOutlined";
import CardGiftcardOutlined from "@mui/icons-material/CardGiftcardOutlined";
import CreditScoreOutlined from "@mui/icons-material/CreditScoreOutlined";
import LockOutlined from "@mui/icons-material/LockOutlined";
import PhoneIphoneOutlined from "@mui/icons-material/PhoneIphoneOutlined";
import ChevronRight from "@mui/icons-material/ChevronRight";

const cardCategoryIcons = {
  debit: AccountBalanceWalletOutlined,
  virtual: PhoneIphoneOutlined,
  credit: CreditScoreOutlined,
  prepaid: CardGiftcardOutlined,
};

function getCardNetwork(number) {
  if (/^4/.test(number)) return "visa";
  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(number)) return "mastercard";
  if (/^3[47]/.test(number)) return "amex";
  if (/^(6011|65)/.test(number)) return "discover";
  return "nmb";
}

function CardWorkspace({ text, card, notice, setNotice, onSubmit, onBack }) {
  const { name, setName, category, setCategory, number, setNumber, expiry, setExpiry, cvc, setCvc, saveCard, setSaveCard } = card;
  const network = getCardNetwork(number);
  const updateField = (setter, value) => {
    setter(value);
    if (notice) setNotice("");
  };

  return (
    <Box className="card-workspace">
      <Box className="workspace-heading">
        <Box>
          <Typography className="eyebrow">{text.paymentMethods}</Typography>
          <Typography variant="h4" className="page-title">{text.addNewCard}</Typography>
          <Typography className="page-description">{text.addCardDescription}</Typography>
        </Box>
        <Button className="back-button" onClick={onBack}>
          <ChevronRight className="back-chevron" /> {text.backToCards}
        </Button>
      </Box>

      <Paper elevation={0} className="add-card-panel">
        <Box className="card-preview-column">
          <Box className={`card-preview${category ? ` card-preview-${category}` : ""}`}>
            <Box className="card-preview-top">
              <Box className="chip-mark" aria-hidden="true"><span /><span /></Box>
              <Box className="card-brand-lockup">
                <Typography className="card-brand">NMB <span>MKONONI</span></Typography>
                {category && <Typography className="card-category-badge">{text.cardTypes[category]}</Typography>}
              </Box>
            </Box>
            <Typography className="preview-number">
              {number ? number.replace(/(\d{4})(?=\d)/g, "$1 ") : "••••  ••••  ••••  ••••"}
            </Typography>
            <Box className="preview-details">
              <Box>
                <Typography className="preview-label">{text.cardHolder}</Typography>
                <Typography className="preview-value">{name || text.yourName}</Typography>
              </Box>
              <Box>
                <Typography className="preview-label">{text.expires}</Typography>
                <Typography className="preview-value">{expiry || "MM/YY"}</Typography>
              </Box>
              <Box className={`card-network-mark network-${network}`} aria-label={`${network} card network`}>
                {network === "mastercard" ? <><span /><span /></> : network.toUpperCase()}
              </Box>
            </Box>
          </Box>
          <Box className="secure-note">
            <Box className="secure-icon"><LockOutlined /></Box>
            <Box>
              <Typography fontWeight={700}>{text.secureTitle}</Typography>
              <Typography variant="body2" color="text.secondary">{text.secureDescription}</Typography>
            </Box>
          </Box>
        </Box>

        <Box component="form" onSubmit={onSubmit} className="card-form">
          <Box className="form-heading">
            <Typography variant="h6" fontWeight={700}>{text.cardDetails}</Typography>
            <Typography variant="body2" color="text.secondary">{text.cardInstructions}</Typography>
          </Box>
          <Stack spacing={2.25}>
            <TextField
              fullWidth
              label={text.nameOnCard}
              placeholder={text.namePlaceholder}
              value={name}
              onChange={(event) => updateField(setName, event.target.value)}
              autoComplete="cc-name"
            />
            <Box className="card-type-picker">
              <Box className="card-type-picker-heading">
                <Box>
                  <Typography className="card-type-picker-title">{text.cardCategory}</Typography>
                  <Typography className="card-type-picker-hint">{text.cardTypeHint}</Typography>
                </Box>
              </Box>
              <Box
                className="card-type-grid"
                role="group"
                aria-label={text.cardCategory}
              >
                {Object.entries(text.cardTypes).map(([value, label]) => {
                  const CategoryIcon = cardCategoryIcons[value];
                  return (
                    <Button
                      key={value}
                      type="button"
                      className={`card-type-option card-type-option-${value}${category === value ? " is-selected" : ""}`}
                      onClick={() => updateField(setCategory, value)}
                      aria-pressed={category === value}
                    >
                      <CategoryIcon className="card-type-option-icon" aria-hidden="true" />
                      <span className="card-type-option-label">{label}</span>
                      <span className="card-type-option-mark" aria-hidden="true">{category === value ? "✓" : ""}</span>
                    </Button>
                  );
                })}
              </Box>
            </Box>
            <TextField
              fullWidth
              label={text.cardNumber}
              placeholder={text.cardNumberPlaceholder}
              value={number.replace(/(\d{4})(?=\d)/g, "$1 ")}
              onChange={(event) => updateField(setNumber, event.target.value.replace(/\D/g, "").slice(0, 19))}
              error={notice === "invalidCardNumber"}
              helperText={notice === "invalidCardNumber" ? text.invalidCardNumber : undefined}
              slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "cc-number", maxLength: 23 } }}
            />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                label={text.expiryDate}
                placeholder="MM/YY"
                value={expiry}
                onChange={(event) => {
                  const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
                  updateField(setExpiry, digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits);
                }}
                error={notice === "invalidExpiry"}
                helperText={notice === "invalidExpiry" ? text.invalidExpiry : undefined}
                slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "cc-exp", maxLength: 5 } }}
              />
              <TextField
                fullWidth
                label={text.securityCode}
                placeholder="CVC"
                type="password"
                value={cvc}
                onChange={(event) => updateField(setCvc, event.target.value.replace(/\D/g, "").slice(0, 4))}
                error={notice === "invalidCvc"}
                helperText={notice === "invalidCvc" ? text.invalidCvc : undefined}
                slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "cc-csc", maxLength: 4 } }}
              />
            </Stack>
            <FormControlLabel
              control={
                <Checkbox
                  checked={saveCard}
                  onChange={(event) => updateField(setSaveCard, event.target.checked)}
                  sx={{ color: "#126b58", "&.Mui-checked": { color: "#126b58" } }}
                />
              }
              label={text.saveCard}
              className="save-card-option"
            />
            {notice && (
              <Alert severity={notice === "cardSaved" ? "success" : "error"} onClose={() => setNotice("")}>
                {notice === "cardSaved" ? text.cardSaved : text[notice] || text.missingCard}
              </Alert>
            )}
            <Box className="card-form-footer">
              <Button type="submit" fullWidth variant="contained" className="add-card-button">
                <AddCardOutlined /> {text.addCardButton}
              </Button>
              <Typography className="terms-note">{text.terms}</Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

export default CardWorkspace;
