import { useRef } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddCardOutlined from "@mui/icons-material/AddCardOutlined";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";

function CardWorkspace({ text, card, notice, setNotice, onSubmit, onBack }) {
  const { name, setName, category, setCategory, number, setNumber, expiry, setExpiry, cvc, setCvc, saveCard, setSaveCard } = card;
  const cardTypesRef = useRef(null);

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
            <Box className="card-type-picker">
              <Box className="card-type-picker-heading">
                <Box>
                  <Typography className="card-type-picker-title">{text.cardCategory}</Typography>
                  <Typography className="card-type-picker-hint">{text.cardTypeHint}</Typography>
                </Box>
                <Box className="card-type-controls">
                  <IconButton
                    aria-label={text.previousCardTypes}
                    onClick={() => cardTypesRef.current?.scrollBy({ left: -180, behavior: "smooth" })}
                    size="small"
                  >
                    <ChevronLeft />
                  </IconButton>
                  <IconButton
                    aria-label={text.nextCardTypes}
                    onClick={() => cardTypesRef.current?.scrollBy({ left: 180, behavior: "smooth" })}
                    size="small"
                  >
                    <ChevronRight />
                  </IconButton>
                </Box>
              </Box>
              <Box
                className="card-type-carousel"
                ref={cardTypesRef}
                role="group"
                aria-label={text.cardCategory}
              >
                {Object.entries(text.cardTypes).map(([value, label]) => (
                  <Button
                    key={value}
                    type="button"
                    className={`card-type-option card-type-option-${value}${category === value ? " is-selected" : ""}`}
                    onClick={() => setCategory(value)}
                    aria-pressed={category === value}
                  >
                    <span className="card-type-mini-card" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                    <span className="card-type-option-label">{label}</span>
                    <span className="card-type-option-mark">{category === value ? "✓" : ""}</span>
                  </Button>
                ))}
              </Box>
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
