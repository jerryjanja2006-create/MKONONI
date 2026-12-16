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
import ChevronRight from "@mui/icons-material/ChevronRight";

function CardWorkspace({ text, card, notice, setNotice, onSubmit, onBack }) {
  const { name, setName, category, setCategory, number, setNumber, expiry, setExpiry, cvc, setCvc, saveCard, setSaveCard } = card;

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
          <Box className="card-preview">
            <Box className="card-preview-top">
              <Box className="chip-mark" aria-hidden="true"><span /><span /></Box>
              <Box className="card-brand-lockup">
                <Typography className="card-brand">NMB <span>MKONONI</span></Typography>
                {category && <Typography className="card-category-badge">{text.cardTypes[category]}</Typography>}
              </Box>
            </Box>
            <Typography className="preview-number">
              {number ? `••••  ••••  ••••  ${number.slice(-4)}` : "••••  ••••  ••••  ••••"}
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
              <Typography className="mastercard-mark" aria-label="Card network"><span /><span /></Typography>
            </Box>
          </Box>
          <Box className="secure-note">
            <Box className="secure-icon">✓</Box>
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
              onChange={(event) => setName(event.target.value)}
              autoComplete="cc-name"
            />
            <Box className="card-category-field">
              <label htmlFor="card-category">{text.cardCategory}</label>
              <select id="card-category" value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="" disabled>{text.selectCardCategory}</option>
                {Object.entries(text.cardTypes).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </Box>
            <TextField
              fullWidth
              label={text.cardNumber}
              placeholder={text.cardNumberPlaceholder}
              value={number.replace(/(\d{4})(?=\d)/g, "$1 ")}
              onChange={(event) => setNumber(event.target.value.replace(/\D/g, "").slice(0, 19))}
              slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "cc-number" } }}
            />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                label={text.expiryDate}
                placeholder="MM/YY"
                value={expiry}
                onChange={(event) => setExpiry(event.target.value)}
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
            <Typography className="terms-note">{text.terms}</Typography>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

export default CardWorkspace;
