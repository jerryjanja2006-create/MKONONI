import { useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { getSavedAccountNames } from "./auth.js";
import "./AuthPage.css";

function AuthPage({ language, onToggleLanguage, onLogin, onSignup }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [savedAccounts, setSavedAccounts] = useState(() => getSavedAccountNames());
  const passwordInputRef = useRef(null);
  const isSignup = mode === "signup";
  const text = language === "sw"
    ? {
        language: "English",
        loginTitle: "Ingia",
        signupTitle: "Jisajili",
        fullName: "Jina kamili",
        password: "Nenosiri",
        confirmPassword: "Thibitisha nenosiri",
        login: "Ingia",
        signup: "Jisajili",
        welcome: "Karibu tena!",
        signupPrompt: "Huna akaunti bado? Fungua akaunti yako uanze safari yako.",
        loginPrompt: "Tayari una akaunti? Ingia ili kuendelea na safari yako.",
        createAccount: "Fungua akaunti",
        haveAccount: "Tayari una akaunti?",
        signIn: "Ingia",
        accountExists: "Akaunti yenye jina hili tayari ipo. Tafadhali ingia.",
        invalidCredentials: "Jina au nenosiri si sahihi.",
        nameRequired: "Tafadhali weka jina lako.",
        passwordRequired: "Tafadhali weka nenosiri lako.",
        passwordLength: "Nenosiri lazima liwe na angalau herufi 8.",
        confirmRequired: "Tafadhali thibitisha nenosiri lako.",
        passwordMismatch: "Nenosiri halilingani.",
        authError: "Imeshindikana kuhifadhi akaunti. Tafadhali jaribu tena.",
        rememberMe: "Nikumbuke kwenye kifaa hiki",
        rememberError: "Imeshindikana kuhifadhi chaguo lako la kukumbukwa.",
        localOnly: "Toleo la majaribio: nenosiri huhifadhiwa kama heshi; tumia kidhibiti cha nenosiri cha kivinjari kujaza kiotomatiki.",
        savedAccountsTitle: "Akaunti zilizohifadhiwa kwenye kifaa hiki:",
        useAccount: "Tumia akaunti",
      }
    : {
        language: "Kiswahili",
        loginTitle: "Sign In",
        signupTitle: "Create Account",
        fullName: "Full name",
        password: "Password",
        confirmPassword: "Confirm password",
        login: "Sign In",
        signup: "Sign Up",
        welcome: "Hey there!",
        signupPrompt: "Create your account and step into an amazing new journey.",
        loginPrompt: "Already have an account? Sign in to pick up where you left off.",
        createAccount: "Create account",
        haveAccount: "Already signed up?",
        signIn: "Sign in",
        accountExists: "An account with this name already exists. Please sign in.",
        invalidCredentials: "The name or password is incorrect.",
        nameRequired: "Please enter your name.",
        passwordRequired: "Please enter your password.",
        passwordLength: "Password must contain at least 8 characters.",
        confirmRequired: "Please confirm your password.",
        passwordMismatch: "Passwords do not match.",
        authError: "We couldn't save your account. Please try again.",
        rememberMe: "Remember me on this device",
        rememberError: "We couldn't save your remember-me preference.",
        localOnly: "Demo only: passwords are stored as hashes; use your browser's password manager for autofill.",
        savedAccountsTitle: "Accounts saved on this device:",
        useAccount: "Use account",
      };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setName("");
    setPassword("");
    setConfirmPassword("");
    setRememberMe(false);
    setMessage("");
    setSavedAccounts(getSavedAccountNames());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!name.trim()) {
      setMessage(text.nameRequired);
      return;
    }
    if (!password) {
      setMessage(text.passwordRequired);
      return;
    }
    if (isSignup && password.length < 8) {
      setMessage(text.passwordLength);
      return;
    }
    if (isSignup && !confirmPassword) {
      setMessage(text.confirmRequired);
      return;
    }
    if (isSignup && password !== confirmPassword) {
      setMessage(text.passwordMismatch);
      return;
    }

    setSubmitting(true);
    try {
      const result = isSignup
        ? await onSignup(name, password)
        : await onLogin(name, password, rememberMe);

      if (!result.success) {
        setMessage(isSignup ? text.accountExists : text.invalidCredentials);
      }
    } catch (error) {
      console.error("Authentication failed:", error);
      setMessage(!isSignup && rememberMe ? text.rememberError : text.authError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box className={`auth-page${isSignup ? " auth-page-signup" : ""}`}>
      <Button
        className="auth-language"
        onClick={onToggleLanguage}
        aria-label={`Change language to ${text.language}`}
      >
        {text.language}
      </Button>
      <Box className="auth-card">
        <Box className="auth-form-panel">
          <Box className="auth-brand">
            <span className="auth-brand-mark">N</span>
            <span>NMB <strong>mkononi</strong></span>
          </Box>
          <Box className="auth-form-content">
            <Typography component="h1" className="auth-title">
              {isSignup ? text.signupTitle : text.loginTitle}
            </Typography>
            <Typography className="auth-subtitle">
              {isSignup ? text.signupPrompt : text.loginPrompt}
            </Typography>
            <Box component="form" onSubmit={handleSubmit} className="auth-form" autoComplete="on">
              <Stack spacing={2}>
                {!isSignup && savedAccounts.length > 0 && (
                  <Box className="saved-accounts">
                    <Typography className="saved-accounts-title">
                      {text.savedAccountsTitle}
                    </Typography>
                    <Box className="saved-accounts-list">
                      {savedAccounts.map((accountName) => (
                        <Button
                          key={accountName}
                          type="button"
                          className="saved-account-button"
                          onClick={() => {
                            setName(accountName);
                            setPassword("");
                            setMessage("");
                            requestAnimationFrame(() => passwordInputRef.current?.focus());
                          }}
                          aria-label={`${text.useAccount}: ${accountName}`}
                        >
                          {accountName}
                        </Button>
                      ))}
                    </Box>
                  </Box>
                )}
                <TextField
                  label={text.fullName}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  name="username"
                  autoComplete="username"
                  autoFocus
                  fullWidth
                />
                <TextField
                  label={text.password}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  name="password"
                  inputRef={passwordInputRef}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  fullWidth
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            type="button"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            onClick={() => setShowPassword((visible) => !visible)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                {!isSignup && (
                  <FormControlLabel
                    className="remember-me-option"
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(event) => setRememberMe(event.target.checked)}
                        sx={{ color: "#286d62", "&.Mui-checked": { color: "#286d62" } }}
                      />
                    }
                    label={text.rememberMe}
                  />
                )}
                {isSignup && (
                  <TextField
                    label={text.confirmPassword}
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                    fullWidth
                  />
                )}
                {message && <Alert severity="error">{message}</Alert>}
                <Button
                  className="auth-submit"
                  type="submit"
                  variant="contained"
                  disabled={submitting}
                  fullWidth
                >
                  {submitting ? "…" : isSignup ? text.signup : text.login}
                </Button>
              </Stack>
            </Box>
          </Box>
          <Typography className="auth-local-note">{text.localOnly}</Typography>
        </Box>
        <Box className="auth-promo-panel">
          <Box className="auth-promo-content">
            <Typography component="h2">{text.welcome}</Typography>
            <Typography>
              {isSignup ? text.loginPrompt : text.signupPrompt}
            </Typography>
            <Button
              variant="outlined"
              onClick={() => changeMode(isSignup ? "login" : "signup")}
            >
              {isSignup ? text.signIn : text.createAccount}
            </Button>
            <Typography className="auth-promo-footer">
              {isSignup ? text.haveAccount : "New to NMB Mkononi?"}
            </Typography>
          </Box>
          <Box className="auth-orb auth-orb-one" />
          <Box className="auth-orb auth-orb-two" />
        </Box>
      </Box>
    </Box>
  );
}

export default AuthPage;
