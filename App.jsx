
import { useEffect, useState } from "react";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  InputAdornment,
  Alert,
  Box,
  FormControlLabel,
  Radio,
  RadioGroup
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const questions = [{
  qn: "How do you find out about NMB mkononi",
  opt: ["From friend", "from family"],
}, {
  qn: "Would you like to be a part of NMB mkononi member",
  opt: ["Yes if there is a chance", "absolutely"],
}, {
  qn: "How much would you like to invest",
  opt: ["many money", "i would start with small money"],
}];

const questionStyles = [
  { accent: "#00529b", light: "#eaf4ff", shadow: "rgba(0, 82, 155, 0.18)" },
  { accent: "#087f68", light: "#e9f8f3", shadow: "rgba(8, 127, 104, 0.18)" },
  { accent: "#7353ba", light: "#f2edfc", shadow: "rgba(115, 83, 186, 0.18)" },
];

function MyApp() {

  // =================================
  // 1. REACT STATES
  // =================================

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // Control password visibility independently
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Store feedback message and its type
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("error");
  const [page,setPage]=useState("register");
  const [answers,setAnswers]=useState({});
  const [currentQuestion,setCurrentQuestion]=useState(0);

  useEffect(() => {
    if (severity !== "success" || !message) {
      return;
    }

    const timeoutId = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [message, severity]);


  // =================================
  // 2. FORM VALIDATION
  // =================================

  function handleSubmit(e) {

    e.preventDefault();

    if (name.trim() === "") {
      setMessage("Please enter your name");
      setSeverity("error");
    }

    else if (password === "") {
      setMessage("Please enter your password");
      setSeverity("error");
    }

    else if (password.length < 5) {
      setMessage("Password must contain at least 8 characters");
      setSeverity("error");
    }

    else if (confirm === "") {
      setMessage("Please confirm your password");
      setSeverity("error");
    }

    else if (password !== confirm) {
      setMessage("Passwords do not match");
      setSeverity("error");
    }

    else {
      setMessage("Password created successfully!");
      setSeverity("success");
      setPage("questions")
    }
  }

 
      useEffect(() => {

      if (page !== "questions" || currentQuestion >= questions.length) {
        return;
      }

      const timer = setTimeout(() => {

        setCurrentQuestion((prev) => prev + 1);

      }, 50000);

      return () => clearTimeout(timer);

    }, [currentQuestion, page]);
  // =================================
  // 3. PAGE DESIGN
  // =================================
  function renderQuestionPage() {
  const activeQuestionStyle = questionStyles[currentQuestion % questionStyles.length];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 4,
        px: 2,
        boxSizing: "border-box",
        background: "radial-gradient(circle at top left, #e1efff 0, transparent 38%), linear-gradient(135deg, #f3f7fc 0%, #e9f0f8 100%)"
      }}
    >
      <Container maxWidth="sm" sx={{ px: { xs: 0, sm: 2 } }}>
        <Paper
          elevation={10}
          sx={{
            overflow: "hidden",
            borderRadius: 4,
            border: "1px solid rgba(255,255,255,0.85)",
            boxShadow: "0 24px 70px rgba(24, 50, 80, 0.16)"
          }}
        >
          <Box
            sx={{
              px: { xs: 3, sm: 4 },
              py: 3,
              color: "white",
              background: `linear-gradient(120deg, ${activeQuestionStyle.accent}, ${activeQuestionStyle.accent}cc)`
            }}
          >
            <Typography variant="h4" fontWeight="bold">
              NMB Mkononi
            </Typography>
            <Typography sx={{ mt: 0.5, opacity: 0.88 }}>
              A few quick questions to get to know you
            </Typography>
          </Box>

          <Box sx={{ p: { xs: 3, sm: 4 } }}>
            {currentQuestion < questions.length ? (
              <>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="body2" fontWeight="bold" color="text.secondary">
                      YOUR QUESTIONS
                    </Typography>
                    <Typography variant="body2" fontWeight="bold" sx={{ color: activeQuestionStyle.accent }}>
                      {currentQuestion + 1} of {questions.length}
                    </Typography>
                  </Box>
                  <Box sx={{ height: 7, borderRadius: 5, backgroundColor: "#e8edf3", overflow: "hidden" }}>
                    <Box
                      sx={{
                        height: "100%",
                        width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                        borderRadius: 5,
                        backgroundColor: activeQuestionStyle.accent,
                        transition: "width 350ms ease"
                      }}
                    />
                  </Box>
                </Box>

                <Box
                  key={currentQuestion}
                  sx={{
                    p: { xs: 2.5, sm: 3 },
                    mb: 3,
                    borderRadius: 3,
                    background: `linear-gradient(145deg, ${activeQuestionStyle.light}, #ffffff 78%)`,
                    border: `1px solid ${activeQuestionStyle.accent}30`,
                    boxShadow: `0 14px 34px ${activeQuestionStyle.shadow}`,
                    animation: "questionPop 420ms cubic-bezier(0.2, 0.8, 0.2, 1)",
                    "@keyframes questionPop": {
                      "0%": { opacity: 0, transform: "translateY(16px) scale(0.97)" },
                      "100%": { opacity: 1, transform: "translateY(0) scale(1)" }
                    }
                  }}
                >
                  <Typography
                    variant="overline"
                    fontWeight="bold"
                    sx={{ color: activeQuestionStyle.accent, letterSpacing: 1.2 }}
                  >
                    QUESTION {currentQuestion + 1}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ mt: 0.5, mb: 2.5, lineHeight: 1.4 }}>
                    {questions[currentQuestion].qn}
                  </Typography>

                  <RadioGroup
                    value={answers[currentQuestion] || ""}
                    onChange={(e) => {
                      setAnswers({
                        ...answers,
                        [currentQuestion]: e.target.value
                      });
                    }}
                  >
                    {questions[currentQuestion].opt.map((option, i) => (
                      <FormControlLabel
                        key={i}
                        value={option}
                        control={
                          <Radio
                            sx={{
                              color: activeQuestionStyle.accent,
                              "&.Mui-checked": { color: activeQuestionStyle.accent }
                            }}
                          />
                        }
                        label={option}
                        sx={{
                          m: 0,
                          mb: 1.25,
                          px: 1.5,
                          width: "100%",
                          boxSizing: "border-box",
                          border: "1px solid #e1e7ef",
                          borderRadius: 2,
                          backgroundColor: "rgba(255,255,255,0.86)",
                          transition: "border-color 180ms ease, background-color 180ms ease, transform 180ms ease",
                          "&:last-of-type": { mb: 0 },
                          "&:hover": {
                            borderColor: activeQuestionStyle.accent,
                            transform: "translateY(-1px)"
                          },
                          "&:has(.Mui-checked)": {
                            borderColor: activeQuestionStyle.accent,
                            backgroundColor: activeQuestionStyle.light
                          },
                          "& .MuiFormControlLabel-label": {
                            py: 1.25,
                            fontWeight: 500
                          }
                        }}
                      />
                    ))}
                  </RadioGroup>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={() => setCurrentQuestion((prev) => prev + 1)}
                  sx={{
                    py: 1.5,
                    borderRadius: 2.5,
                    backgroundColor: activeQuestionStyle.accent,
                    fontWeight: "bold",
                    boxShadow: `0 8px 18px ${activeQuestionStyle.shadow}`,
                    "&:hover": { backgroundColor: activeQuestionStyle.accent, filter: "brightness(0.9)" }
                  }}
                >
                  {currentQuestion === questions.length - 1 ? "Finish" : "Next question"}
                </Button>
              </>
            ) : (
              <Box sx={{ py: 4, textAlign: "center" }}>
                <Typography variant="h5" fontWeight="bold" color="success.main" sx={{ mb: 1 }}>
                  Thank you!
                </Typography>
                <Typography color="text.secondary">
                  You have completed all questions.
                </Typography>
              </Box>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

  return (
    <>
      {page === "register" && (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#eef3f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 4
      }}
    >

      {/* Controls the maximum page width */}
      <Container maxWidth="sm">

        {/* Main white card */}
        <Paper
          elevation={5}
          sx={{
            borderRadius: 4,
            overflow: "hidden"
          }}
        >

          {/* BRANDING SECTION */}
          <Box
            sx={{
              backgroundColor: "#00529b",
              color: "white",
              textAlign: "center",
              py: 4
            }}
          >

            <Typography variant="h4" fontWeight="bold">
              NMB Mkononi
            </Typography>

            <Typography variant="body2" sx={{ mt: 1 }}>
              YOUR INVEST ,YOUR FUTURE
            </Typography>

          </Box>


          {/* FORM SECTION */}
          <Box sx={{ p: { xs: 3, sm: 4 } }}>

            <Stack spacing={2.5}>

              {/* Welcome heading */}
              <Typography
                variant="h5"
                fontWeight="bold"
                textAlign="center"
              >
                Welcome, {name || ""}
              </Typography>

              <Typography
                color="text.secondary"
                textAlign="center"
              >
                Create your secure password
              </Typography>


              {/* FORM START */}
              <Box component="form" onSubmit={handleSubmit}>

                <Stack spacing={2.5}>

                  {/* NAME INPUT */}
                  <TextField
                    label="Full Name"
                    fullWidth
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value.toUpperCase());
                      setMessage("");
                    }}
                  />


                  {/* PASSWORD INPUT */}
                  <TextField
                    label="Password"
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setMessage("");
                    }}

                    // Places the visibility icon inside the input
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">

                            <IconButton
                              type="button"
                              onClick={() =>
                                setShowPassword(!showPassword)
                              }
                            >
                              {showPassword ?
                                <Visibility /> :
                                <VisibilityOff />
                              }
                            </IconButton>

                          </InputAdornment>
                        )
                      }
                    }}
                  />


                  {/* CONFIRM PASSWORD INPUT */}
                  <TextField
                    label="Confirm Password"
                    fullWidth
                    type={showConfirm ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => {
                      setConfirm(e.target.value);
                      setMessage("");
                    }}

                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">

                            <IconButton
                              type="button"
                              onClick={() =>
                                setShowConfirm(!showConfirm)
                              }
                            >
                              {showConfirm ?
                                <Visibility /> :
                                <VisibilityOff/>
                              }
                            </IconButton>

                          </InputAdornment>
                        )
                      }
                    }}
                  />


                  {/* FEEDBACK MESSAGE */}
                  {message && (
                    <Alert severity={severity}>
                      {message}
                    </Alert>
                  )}


                  {/* SUBMIT BUTTON */}
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{
                      py: 1.5,
                      borderRadius: 3,
                      backgroundColor: "#00529b",
                      fontWeight: "bold",
                      "&:hover": {
                        backgroundColor: "#003c73"
                      }
                    }}
                  >
                    Continue
                  </Button>

                </Stack>

              </Box>
              {/* FORM END */}

            </Stack>

          </Box>

        </Paper>

      </Container>

    </Box>

      )}
      {page === "questions" && renderQuestionPage()}
    </>
  );
}
    
export default MyApp;
