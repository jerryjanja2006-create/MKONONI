
import { useEffect, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  FormControlLabel,
  Radio,
  RadioGroup
} from "@mui/material";

import AuthPage from "./AuthPage.jsx";
import {
  authenticateAccount,
  clearRememberedUser,
  getRememberedUser,
  registerAccount,
  rememberUser,
} from "./auth.js";
import UserPage from "./UserPage.jsx";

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

const swahiliQuestions = [{
  qn: "Ulijuaje kuhusu NMB Mkononi?",
  opt: ["Kutoka kwa rafiki", "Kutoka kwa familia"],
}, {
  qn: "Je, ungependa kuwa mwanachama wa NMB Mkononi?",
  opt: ["Ndiyo, nikipata nafasi", "Ndiyo, bila shaka"],
}, {
  qn: "Ungependa kuwekeza kiasi gani?",
  opt: ["Pesa nyingi", "Ningeanza na kiasi kidogo cha pesa"],
}];

const appText = {
  en: {
    questionIntro: "A few quick questions to get to know you",
    yourQuestions: "YOUR QUESTIONS",
    question: "QUESTION",
    of: "of",
    nextQuestion: "Next question",
    finish: "Finish",
    thankYou: "Thank you!",
    questionsComplete: "You have completed all questions.",
  },
  sw: {
    questionIntro: "Maswali machache ili tukufahamu vizuri",
    yourQuestions: "MASWALI YAKO",
    question: "SWALI",
    of: "kati ya",
    nextQuestion: "Swali linalofuata",
    finish: "Maliza",
    thankYou: "Asante!",
    questionsComplete: "Umekamilisha maswali yote.",
  },
};

const questionStyles = [
  { accent: "#00529b", light: "#eaf4ff", shadow: "rgba(0, 82, 155, 0.18)" },
  { accent: "#087f68", light: "#e9f8f3", shadow: "rgba(8, 127, 104, 0.18)" },
  { accent: "#7353ba", light: "#f2edfc", shadow: "rgba(115, 83, 186, 0.18)" },
];

function MyApp() {

  // =================================
  // 1. REACT STATES
  // =================================

  const [rememberedUser] = useState(() => getRememberedUser());
  const [user, setUser] = useState(rememberedUser);
  const [page, setPage] = useState(rememberedUser ? "userPage" : "auth");
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [language, setLanguage] = useState("en");
  const text = appText[language];
  const displayedQuestions = language === "sw" ? swahiliQuestions : questions;

  const toggleLanguage = () => {
    setLanguage((currentLanguage) => currentLanguage === "en" ? "sw" : "en");
  };

    // Keep onboarding moving if a question stays open for 50 seconds.
    useEffect(() => {

      if (page !== "questions" || currentQuestion >= questions.length) {
        return;
      }

      const timer = setTimeout(() => {
        if (currentQuestion === questions.length - 1) {
          setPage("userPage");
          return;
        }
        setCurrentQuestion((prev) => prev + 1);

      }, 50000);

      // Cancel the old timer when the question changes or this screen closes.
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
              {text.questionIntro}
            </Typography>
          </Box>

          <Box sx={{ p: { xs: 3, sm: 4 } }}>
            {currentQuestion < questions.length ? (
              <>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="body2" fontWeight="bold" color="text.secondary">
                      {text.yourQuestions}
                    </Typography>
                    <Typography variant="body2" fontWeight="bold" sx={{ color: activeQuestionStyle.accent }}>
                      {currentQuestion + 1} {text.of} {questions.length}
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
                    {text.question} {currentQuestion + 1}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ mt: 0.5, mb: 2.5, lineHeight: 1.4 }}>
                    {displayedQuestions[currentQuestion].qn}
                  </Typography>

                  <RadioGroup
                    value={answers[currentQuestion] || ""}
                    onChange={(e) => {
                      // Copy earlier answers, then save this answer by question number.
                      setAnswers((currentAnswers) => ({
                        ...currentAnswers,
                        [currentQuestion]: e.target.value
                      }));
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
                        label={displayedQuestions[currentQuestion].opt[i]}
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
                  disabled={!answers[currentQuestion]}
                  onClick={() => {
                    if (currentQuestion === questions.length - 1) {
                      setPage("userPage");
                      return;
                    }
                    setCurrentQuestion((prev) => prev + 1);
                  }}
                  sx={{
                    py: 1.5,
                    borderRadius: 2.5,
                    backgroundColor: activeQuestionStyle.accent,
                    fontWeight: "bold",
                    boxShadow: `0 8px 18px ${activeQuestionStyle.shadow}`,
                    "&:hover": { backgroundColor: activeQuestionStyle.accent, filter: "brightness(0.9)" }
                  }}
                >
                  {currentQuestion === questions.length - 1 ? text.finish : text.nextQuestion}
                </Button>
              </>
            ) : (
              <Box sx={{ py: 4, textAlign: "center" }}>
                <Typography variant="h5" fontWeight="bold" color="success.main" sx={{ mb: 1 }}>
                  {text.thankYou}
                </Typography>
                <Typography color="text.secondary">
                  {text.questionsComplete}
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
      {page === "auth" && (
        <AuthPage
          language={language}
          onToggleLanguage={toggleLanguage}
          onSignup={async (name, password) => {
            const result = await registerAccount(name, password);
            if (result.success) {
              setUser(result.user);
              setAnswers({});
              setCurrentQuestion(0);
              setPage("questions");
            }
            return result;
          }}
          onLogin={async (name, password, shouldRemember) => {
            const result = await authenticateAccount(name, password);
            if (result.success) {
              if (shouldRemember) {
                rememberUser(result.user);
              } else {
                clearRememberedUser();
              }
              setUser(result.user);
              setPage("userPage");
            }
            return result;
          }}
        />
      )}
      {page === "questions" && renderQuestionPage()}
      {page === "userPage" && (
        <UserPage
          language={language}
          onToggleLanguage={toggleLanguage}
          name={user?.name || ""}
          onLogout={() => {
            clearRememberedUser();
            setUser(null);
            setPage("auth");
          }}
        />
      )}
    </>
  );
}
    
export default MyApp;
