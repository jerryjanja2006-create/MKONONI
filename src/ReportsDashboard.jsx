import { useState } from "react";
import { Alert, Box, Button, Paper, Typography } from "@mui/material";
import AccountBalanceWalletOutlined from "@mui/icons-material/AccountBalanceWalletOutlined";
import AssessmentOutlined from "@mui/icons-material/AssessmentOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import SwapHoriz from "@mui/icons-material/SwapHoriz";
import TrendingDownOutlined from "@mui/icons-material/TrendingDownOutlined";

const DAY_MS = 24 * 60 * 60 * 1000;

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDate(value) {
  if (!value) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (dateOnly) return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function shiftCalendarDate(date, days) {
  const shifted = new Date(date);
  shifted.setDate(shifted.getDate() + days);
  return shifted;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function endOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
}

function getCalendarDayCount(start, end) {
  const startUtc = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const endUtc = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.max(1, Math.round((endUtc - startUtc) / DAY_MS) + 1);
}

function getSelectedRange(period, customStart, customEnd, now) {
  const today = startOfDay(now);
  if (period === "today") return { start: today, end: endOfDay(today) };
  if (period === "thisWeek") {
    const mondayOffset = (today.getDay() + 6) % 7;
    const start = shiftCalendarDate(today, -mondayOffset);
    return { start, end: endOfDay(today) };
  }
  if (period === "thisMonth") {
    return { start: new Date(now.getFullYear(), now.getMonth(), 1), end: endOfDay(today) };
  }
  if (period === "lastMonth") {
    return {
      start: new Date(now.getFullYear(), now.getMonth() - 1, 1),
      end: new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999),
    };
  }
  if (period === "thisYear") {
    return { start: new Date(now.getFullYear(), 0, 1), end: endOfDay(today) };
  }
  if (!customStart || !customEnd) return null;
  const start = parseDate(customStart);
  const end = parseDate(customEnd);
  if (!start || !end || start > end) return null;
  return { start: startOfDay(start), end: endOfDay(end) };
}

function getPreviousRange(period, range, now) {
  if (period === "today") {
    return { start: shiftCalendarDate(range.start, -1), end: shiftCalendarDate(range.end, -1) };
  }
  if (period === "thisWeek") {
    return { start: shiftCalendarDate(range.start, -7), end: shiftCalendarDate(range.end, -7) };
  }
  if (period === "thisMonth") {
    const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    const throughDay = Math.min(now.getDate(), lastDay);
    return {
      start: previousMonth,
      end: new Date(previousMonth.getFullYear(), previousMonth.getMonth(), throughDay, 23, 59, 59, 999),
    };
  }
  if (period === "lastMonth") {
    return {
      start: new Date(now.getFullYear(), now.getMonth() - 2, 1),
      end: new Date(now.getFullYear(), now.getMonth() - 1, 0, 23, 59, 59, 999),
    };
  }
  if (period === "thisYear") {
    const start = new Date(now.getFullYear() - 1, 0, 1);
    const previousMonthLastDay = new Date(now.getFullYear() - 1, now.getMonth() + 1, 0).getDate();
    const end = new Date(
      now.getFullYear() - 1,
      now.getMonth(),
      Math.min(now.getDate(), previousMonthLastDay),
      23,
      59,
      59,
      999,
    );
    return { start, end };
  }
  const duration = range.end.getTime() - range.start.getTime() + 1;
  return {
    start: new Date(range.start.getTime() - duration),
    end: new Date(range.start.getTime() - 1),
  };
}

function makeTransactions(received, transfers, withdrawals) {
  const transactions = [
    ...received.map((item, index) => ({
      id: item.id || `received:${index}`,
      type: "received",
      description: item.description || item.senderName,
      category: "Money received",
      amount: Number(item.amount),
      charge: 0,
      date: parseDate(item.dateTime),
      reference: item.reference,
    })),
    ...transfers.map((item, index) => ({
      id: item.id || `transfer:${index}`,
      type: "transfer",
      description: item.recipientName ? `Transfer to ${item.recipientName}` : "Money transfer",
      category: "Transfer",
      amount: Number(item.amount),
      charge: Number(item.charges),
      date: parseDate(item.dateTime),
      reference: item.reference,
    })),
    ...withdrawals.map((item, index) => ({
      id: item.id || `withdrawal:${index}`,
      type: "withdrawal",
      description: item.method ? `Withdrawal - ${item.method}` : "Cash withdrawal",
      category: "Withdrawal",
      amount: Number(item.amount),
      charge: Number(item.charges),
      date: parseDate(item.dateTime),
      reference: item.reference,
    })),
  ];
  const unique = new Map();
  transactions.forEach((transaction) => {
    if (!unique.has(transaction.id)) unique.set(transaction.id, transaction);
  });
  return [...unique.values()]
    .filter((transaction) => (
      Number.isFinite(transaction.amount)
      && transaction.amount > 0
      && Number.isFinite(transaction.charge)
      && transaction.charge >= 0
      && transaction.date
    ))
    .sort((first, second) => second.date - first.date);
}

function sumAmounts(transactions) {
  return transactions.reduce((total, transaction) => total + transaction.amount, 0);
}

function sumOutflow(transactions) {
  return transactions.reduce((total, transaction) => total + transaction.amount + transaction.charge, 0);
}

function transactionValue(transaction) {
  return transaction.amount + transaction.charge;
}

function formatAmount(amount, language) {
  const locale = language === "sw" ? "sw-TZ" : "en-TZ";
  return `TSh ${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(amount)}`;
}

function formatDate(date, language, options = { day: "numeric", month: "short", year: "numeric" }) {
  if (!date) return "—";
  return new Intl.DateTimeFormat(language === "sw" ? "sw-TZ" : "en-TZ", options).format(date);
}

function periodComparison(current, previous, labels) {
  if (previous === 0) {
    return current === 0 ? labels.noPreviousActivity : labels.newActivity;
  }
  const change = ((current - previous) / previous) * 100;
  const direction = change >= 0 ? labels.increase : labels.decrease;
  return `${direction} ${Math.abs(change).toFixed(1)}% ${labels.vsPrevious}`;
}

function makeTrendBuckets(range, transactions, language) {
  const durationDays = getCalendarDayCount(range.start, range.end);
  const bucketDays = durationDays <= 14 ? 1 : durationDays <= 90 ? 7 : null;
  const buckets = [];

  if (bucketDays) {
    for (let offset = 0; offset < durationDays; offset += bucketDays) {
      const start = shiftCalendarDate(range.start, offset);
      const end = new Date(Math.min(range.end.getTime(), shiftCalendarDate(start, bucketDays).getTime() - 1));
      buckets.push({ start, end, income: 0, outflow: 0 });
    }
  } else {
    const cursor = new Date(range.start.getFullYear(), range.start.getMonth(), 1);
    const monthCount = (range.end.getFullYear() - range.start.getFullYear()) * 12
      + range.end.getMonth() - range.start.getMonth() + 1;
    const monthsPerBucket = Math.max(1, Math.ceil(monthCount / 24));
    while (cursor <= range.end) {
      const start = new Date(Math.max(cursor.getTime(), range.start.getTime()));
      const end = new Date(Math.min(
        new Date(cursor.getFullYear(), cursor.getMonth() + monthsPerBucket, 0, 23, 59, 59, 999).getTime(),
        range.end.getTime(),
      ));
      buckets.push({ start, end, income: 0, outflow: 0 });
      cursor.setMonth(cursor.getMonth() + monthsPerBucket);
    }
  }

  transactions.forEach((transaction) => {
    const bucket = buckets.find(({ start, end }) => transaction.date >= start && transaction.date <= end);
    if (!bucket) return;
    if (transaction.type === "received") bucket.income += transaction.amount;
    else bucket.outflow += transactionValue(transaction);
  });

  const maxAmount = Math.max(0, ...buckets.flatMap((bucket) => [bucket.income, bucket.outflow]));
  return buckets.map((bucket) => ({
    ...bucket,
    label: formatDate(bucket.start, language, bucketDays === null
      ? { month: "short", year: buckets.length > 12 ? "2-digit" : undefined }
      : { day: "numeric", month: "short" }),
    incomeHeight: maxAmount ? (bucket.income / maxAmount) * 100 : 0,
    outflowHeight: maxAmount ? (bucket.outflow / maxAmount) * 100 : 0,
  }));
}

function getWeeklyActivity(transactions, range, language) {
  const end = range.end;
  const start = new Date(Math.max(range.start.getTime(), shiftCalendarDate(startOfDay(end), -6).getTime()));
  const days = [];
  for (let date = startOfDay(start); date <= end; date = shiftCalendarDate(date, 1)) {
    days.push({ date, amount: 0, count: 0 });
  }
  transactions.forEach((transaction) => {
    const day = days.find(({ date }) => localDateKey(date) === localDateKey(transaction.date));
    if (!day) return;
    day.amount += transactionValue(transaction);
    day.count += 1;
  });
  const maxAmount = Math.max(0, ...days.map((day) => day.amount));
  return days.map((day) => ({
    ...day,
    label: formatDate(day.date, language, { weekday: "short" }),
    height: maxAmount ? (day.amount / maxAmount) * 100 : 0,
  }));
}

function toCsvCell(value) {
  const raw = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replaceAll('"', '""')}"`;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ReportsDashboard({ receivedTransactions, transfers, withdrawals, language, labels, onSelectPage }) {
  const now = new Date();
  const [period, setPeriod] = useState("thisMonth");
  const [customStart, setCustomStart] = useState(localDateKey(now));
  const [customEnd, setCustomEnd] = useState(localDateKey(now));
  const [showAllTransactions, setShowAllTransactions] = useState(false);
  const [exportStatus, setExportStatus] = useState("");

  const range = getSelectedRange(period, customStart, customEnd, now);
  const rangeError = period === "custom" && !range;
  const allTransactions = makeTransactions(receivedTransactions, transfers, withdrawals);
  const withinRange = range && !rangeError
    ? allTransactions.filter(({ date }) => date >= range.start && date <= range.end)
    : [];
  const previousRange = range && !rangeError ? getPreviousRange(period, range, now) : null;
  const previousTransactions = previousRange
    ? allTransactions.filter(({ date }) => date >= previousRange.start && date <= previousRange.end)
    : [];

  const received = withinRange.filter(({ type }) => type === "received");
  const transferRecords = withinRange.filter(({ type }) => type === "transfer");
  const withdrawalRecords = withinRange.filter(({ type }) => type === "withdrawal");
  const previousReceived = previousTransactions.filter(({ type }) => type === "received");
  const previousOutflow = previousTransactions.filter(({ type }) => type !== "received");
  const incomeTotal = sumAmounts(received);
  const transferTotal = sumAmounts(transferRecords);
  const withdrawalTotal = sumAmounts(withdrawalRecords);
  const transferCharges = transferRecords.reduce((total, record) => total + record.charge, 0);
  const withdrawalCharges = withdrawalRecords.reduce((total, record) => total + record.charge, 0);
  const totalCharges = transferCharges + withdrawalCharges;
  const outflowTotal = transferTotal + withdrawalTotal + totalCharges;
  const netRecordedFlow = incomeTotal - outflowTotal;
  const previousIncomeTotal = sumAmounts(previousReceived);
  const previousOutflowTotal = sumOutflow(previousOutflow);
  const latestReceived = received[0];
  const latestOutflow = withinRange.find(({ type }) => type !== "received");
  const trendBuckets = range && !rangeError ? makeTrendBuckets(range, withinRange, language) : [];
  const activityDays = range && !rangeError ? getWeeklyActivity(withinRange, range, language) : [];
  const activityTransactions = withinRange.filter((transaction) =>
    activityDays.some(({ date }) => localDateKey(date) === localDateKey(transaction.date)),
  );
  const activityTotal = sumOutflow(activityTransactions);
  const activityCounts = activityDays.reduce((total, day) => total + day.count, 0);
  const mostActiveDay = activityDays.reduce((active, day) =>
    day.count > (active?.count ?? 0) ? day : active, null);
  const visibleTransactions = showAllTransactions ? withinRange : withinRange.slice(0, 5);

  const handleExport = async (format) => {
    setExportStatus("exporting");
    await new Promise((resolve) => window.setTimeout(resolve, 40));
    try {
      const filename = `mkononi-report-${localDateKey(now)}`;
      const startLabel = range ? formatDate(range.start, language) : "";
      const endLabel = range ? formatDate(range.end, language) : "";
      if (format === "csv") {
        const rows = [
          [labels.dashboardTitle],
          [labels.selectedDateRange, startLabel, endLabel],
          [labels.totalReceived, incomeTotal],
          [labels.totalTransfers, transferTotal],
          [labels.totalWithdrawals, withdrawalTotal],
          [labels.totalCharges, totalCharges],
          [labels.recordedOutflow, outflowTotal],
          [labels.netRecordedFlow, netRecordedFlow],
          [`${labels.previousPeriod}: ${labels.totalReceived}`, previousIncomeTotal],
          [`${labels.previousPeriod}: ${labels.recordedOutflow}`, previousOutflowTotal],
          [],
          [labels.transactionDescription, labels.transactionCategory, labels.amount, labels.charge, labels.dateTime, labels.status],
          ...withinRange.map((transaction) => [
            transaction.description,
            transaction.category,
            transaction.amount,
            transaction.charge,
            formatDate(transaction.date, language, { dateStyle: "short", timeStyle: "short" }),
            labels.statusUnavailable,
          ]),
        ];
        const csv = `\uFEFF${rows.map((row) => row.map(toCsvCell).join(",")).join("\r\n")}`;
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        downloadBlob(blob, `${filename}.csv`);
      } else {
        const { jsPDF } = await import("jspdf");
        const pdf = new jsPDF();
        let y = 20;
        pdf.setFontSize(18);
        pdf.setTextColor(17, 61, 58);
        pdf.text(`Mkononi - ${labels.dashboardTitle}`, 15, y);
        y += 10;
        pdf.setFontSize(10);
        pdf.setTextColor(90, 105, 110);
        pdf.text(`${labels.selectedDateRange}: ${startLabel} - ${endLabel}`, 15, y);
        y += 11;
        pdf.setFontSize(11);
        pdf.setTextColor(35, 55, 60);
        [
          [labels.totalReceived, incomeTotal],
          [labels.totalTransfers, transferTotal],
          [labels.totalWithdrawals, withdrawalTotal],
          [labels.totalCharges, totalCharges],
          [labels.recordedOutflow, outflowTotal],
          [labels.netRecordedFlow, netRecordedFlow],
          [`${labels.previousPeriod}: ${labels.totalReceived}`, previousIncomeTotal],
          [`${labels.previousPeriod}: ${labels.recordedOutflow}`, previousOutflowTotal],
        ].forEach(([label, amount]) => {
          pdf.text(`${label}: TSh ${new Intl.NumberFormat("en-TZ", { maximumFractionDigits: 2 }).format(amount)}`, 15, y);
          y += 7;
        });
        y += 5;
        pdf.setDrawColor(217, 229, 226);
        pdf.line(15, y, 195, y);
        y += 8;
        pdf.setFontSize(9);
        withinRange.forEach((transaction) => {
          if (y > 278) {
            pdf.addPage();
            y = 20;
          }
          const date = formatDate(transaction.date, language, { dateStyle: "short", timeStyle: "short" });
          const description = pdf.splitTextToSize(
            `${date} | ${transaction.description} | ${transaction.category}`.replace(/[^\x20-\x7E]/g, " "),
            180,
          );
          pdf.text(description, 15, y);
          y += description.length * 5 + 2;
          pdf.text(
            `TSh ${new Intl.NumberFormat("en-TZ", { maximumFractionDigits: 2 }).format(transaction.amount)} | ${labels.charge}: TSh ${new Intl.NumberFormat("en-TZ", { maximumFractionDigits: 2 }).format(transaction.charge)} | ${labels.statusUnavailable}`.replace(/[^\x20-\x7E]/g, " "),
            15,
            y,
          );
          y += 7;
        });
        downloadBlob(pdf.output("blob"), `${filename}.pdf`);
      }
      setExportStatus(format === "csv" ? "csvDone" : "pdfDone");
    } catch (error) {
      console.error("Report export failed", error);
      setExportStatus("exportFailed");
    }
  };

  const amountString = (amount) => formatAmount(amount, language);
  const dateRangeLabel = range
    ? `${formatDate(range.start, language)} - ${formatDate(range.end, language)}`
    : "";
  const reportAnimationKey = `${period}-${customStart}-${customEnd}`;
  const cardIcon = {
    received: <AccountBalanceWalletOutlined />,
    transfer: <SwapHoriz />,
    withdrawal: <PaymentsOutlined />,
  };

  return (
    <Box className="card-workspace reports-dashboard">
      <Box className="workspace-heading reports-page-heading">
        <Box>
          <Typography className="eyebrow">{labels.eyebrow}</Typography>
          <Typography variant="h4" className="page-title">{labels.dashboardTitle}</Typography>
          <Typography className="page-description">{labels.dashboardDescription}</Typography>
        </Box>
      </Box>

      <Paper elevation={0} className="reports-toolbar">
        <Box className="reports-date-controls">
          <label htmlFor="reports-period">{labels.dateRange}</label>
          <select
            id="reports-period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option value="today">{labels.today}</option>
            <option value="thisWeek">{labels.thisWeek}</option>
            <option value="thisMonth">{labels.thisMonth}</option>
            <option value="lastMonth">{labels.lastMonth}</option>
            <option value="thisYear">{labels.thisYear}</option>
            <option value="custom">{labels.customRange}</option>
          </select>
        </Box>
        {period === "custom" && (
          <Box className="reports-custom-dates">
            <label>
              <span>{labels.fromDate}</span>
              <input type="date" value={customStart} onChange={(event) => setCustomStart(event.target.value)} />
            </label>
            <label>
              <span>{labels.toDate}</span>
              <input type="date" value={customEnd} onChange={(event) => setCustomEnd(event.target.value)} />
            </label>
          </Box>
        )}
        <Box className="reports-export-actions">
          <Button
            className="reports-export-button"
            onClick={() => handleExport("csv")}
            disabled={Boolean(rangeError || exportStatus === "exporting")}
          >
            {labels.exportCsv}
          </Button>
          <Button
            className="reports-export-button reports-export-primary"
            onClick={() => handleExport("pdf")}
            disabled={Boolean(rangeError || exportStatus === "exporting")}
          >
            {labels.exportPdf}
          </Button>
        </Box>
      </Paper>
      <Box className="reports-feedback" aria-live="polite">
        {rangeError && <Alert severity="warning">{labels.invalidDateRange}</Alert>}
        {exportStatus === "exporting" && <Alert severity="info">{labels.exporting}</Alert>}
        {(exportStatus === "csvDone" || exportStatus === "pdfDone") && (
          <Alert severity="success">{exportStatus === "csvDone" ? labels.csvExportDone : labels.pdfExportDone}</Alert>
        )}
        {exportStatus === "exportFailed" && <Alert severity="error">{labels.exportFailed}</Alert>}
      </Box>

      <Paper
        elevation={0}
        className="reports-overview-panel"
        key={`${reportAnimationKey}-overview`}
      >
        <Box className="reports-overview-heading">
          <Box>
            <Typography className="reports-section-eyebrow">{labels.financialOverview}</Typography>
            <Typography className="reports-range-label">{dateRangeLabel}</Typography>
          </Box>
          <Typography className="reports-data-note">{labels.recordedDataNote}</Typography>
        </Box>
        <Box className="reports-overview-grid">
          <Box className="overview-metric">
            <Typography>{labels.totalReceived}</Typography>
            <strong>{amountString(incomeTotal)}</strong>
          </Box>
          <Box className="overview-metric">
            <Typography>{labels.totalTransfers}</Typography>
            <strong>{amountString(transferTotal)}</strong>
          </Box>
          <Box className="overview-metric">
            <Typography>{labels.totalWithdrawals}</Typography>
            <strong>{amountString(withdrawalTotal)}</strong>
          </Box>
          <Box className="overview-metric">
            <Typography>{labels.recordedOutflow}</Typography>
            <strong>{amountString(outflowTotal)}</strong>
          </Box>
          <Box className={`overview-metric overview-net-flow${netRecordedFlow < 0 ? " negative" : ""}`}>
            <Typography>{labels.netRecordedFlow}</Typography>
            <strong>{amountString(netRecordedFlow)}</strong>
          </Box>
        </Box>
        <Typography className="reports-overview-disclaimer">{labels.netFlowDisclaimer}</Typography>
      </Paper>

      <Box className="reports-primary-grid">
        <Paper
          elevation={0}
          className="reports-analytics-card reports-income-card"
          key={`${reportAnimationKey}-income`}
        >
          <Box className="reports-card-heading">
            <Box className="reports-card-icon"><AccountBalanceWalletOutlined /></Box>
            <Box>
              <Typography className="reports-card-kicker">{labels.incomeCardTitle}</Typography>
              <Typography className="reports-card-subtitle">{labels.incomeCardDescription}</Typography>
            </Box>
          </Box>
          <Typography className="reports-card-total">{amountString(incomeTotal)}</Typography>
          <Box className="reports-card-stats">
            <Box><span>{labels.incomingTransactions}</span><strong>{received.length}</strong></Box>
            <Box>
              <span>{labels.latestReceived}</span>
              <strong>{latestReceived ? formatDate(latestReceived.date, language, { dateStyle: "medium", timeStyle: "short" }) : labels.noTransactions}</strong>
            </Box>
          </Box>
          <Box className="reports-comparison">
            <Typography>{labels.previousPeriod}</Typography>
            <strong>{amountString(previousIncomeTotal)}</strong>
            <span>{periodComparison(incomeTotal, previousIncomeTotal, labels)}</span>
          </Box>
        </Paper>

        <Paper
          elevation={0}
          className="reports-analytics-card reports-outflow-card"
          key={`${reportAnimationKey}-outflow`}
        >
          <Box className="reports-card-heading">
            <Box className="reports-card-icon"><TrendingDownOutlined /></Box>
            <Box>
              <Typography className="reports-card-kicker">{labels.outflowCardTitle}</Typography>
              <Typography className="reports-card-subtitle">{labels.outflowCardDescription}</Typography>
            </Box>
          </Box>
          <Typography className="reports-card-total">{amountString(outflowTotal)}</Typography>
          <Box className="reports-card-stats reports-outflow-split">
            <Box>
              <span>{labels.totalTransfers}</span>
              <strong>{amountString(transferTotal)} · {transferRecords.length}</strong>
              <span>{labels.charge}: {amountString(transferCharges)}</span>
            </Box>
            <Box>
              <span>{labels.totalWithdrawals}</span>
              <strong>{amountString(withdrawalTotal)} · {withdrawalRecords.length}</strong>
              <span>{labels.charge}: {amountString(withdrawalCharges)}</span>
            </Box>
            <Box className="reports-latest-transaction">
              <span>{labels.latestTransaction}</span>
              <strong>{latestOutflow ? `${latestOutflow.type === "transfer" ? labels.transfer : labels.withdrawal} · ${formatDate(latestOutflow.date, language, { dateStyle: "medium", timeStyle: "short" })}` : labels.noTransactions}</strong>
            </Box>
          </Box>
          <Box className="reports-comparison">
            <Typography>{labels.previousPeriod}</Typography>
            <strong>{amountString(previousOutflowTotal)}</strong>
            <span>{periodComparison(outflowTotal, previousOutflowTotal, labels)}</span>
          </Box>
        </Paper>
      </Box>

      <Box className="reports-secondary-grid">
        <Paper
          elevation={0}
          className="reports-analytics-card reports-spending-card"
          key={`${reportAnimationKey}-spending`}
        >
          <Box className="reports-section-heading">
            <Box className="reports-card-icon reports-icon-muted"><AssessmentOutlined /></Box>
            <Box>
              <Typography className="reports-section-title">{labels.spendingBreakdown}</Typography>
              <Typography className="reports-card-subtitle">{labels.spendingBreakdownSubtitle}</Typography>
            </Box>
          </Box>
          <Box className="reports-unavailable-state">
            <Box className="reports-empty-icon"><PaymentsOutlined /></Box>
            <Typography className="reports-empty-title">{labels.expenseCategoriesUnavailable}</Typography>
            <Typography>{labels.expenseCategoriesDescription}</Typography>
          </Box>
        </Paper>

        <Paper
          elevation={0}
          className="reports-analytics-card reports-trend-card"
          key={`${reportAnimationKey}-trend-card`}
        >
          <Box className="reports-section-heading">
            <Box className="reports-card-icon reports-icon-muted"><CalendarMonthOutlined /></Box>
            <Box>
              <Typography className="reports-section-title">{labels.cashFlowTrend}</Typography>
              <Typography className="reports-card-subtitle">{labels.trendDescription}</Typography>
            </Box>
          </Box>
          <Box className="reports-chart-legend">
            <span><i className="legend-income" />{labels.incomeLegend}</span>
            <span><i className="legend-outflow" />{labels.outflowLegend}</span>
          </Box>
          {withinRange.length === 0 ? (
            <Box className="reports-chart-empty">{labels.noTransactionsForRange}</Box>
          ) : (
            <Box
              className="reports-trend-chart"
              key={`${period}-${localDateKey(range.start)}-${localDateKey(range.end)}-trend`}
              role="img"
              aria-label={labels.trendAccessibleDescription}
            >
              <Box className="reports-chart-gridlines"><i /><i /><i /></Box>
              {trendBuckets.map((bucket, index) => (
                <Box className="reports-trend-column" key={`${bucket.start.toISOString()}-${index}`}>
                  <Box className="reports-trend-bars">
                    <i
                      className="trend-income-bar"
                      style={{ height: `${bucket.income ? Math.max(4, bucket.incomeHeight) : 0}%` }}
                      title={`${labels.incomeLegend}: ${amountString(bucket.income)}`}
                    />
                    <i
                      className="trend-outflow-bar"
                      style={{ height: `${bucket.outflow ? Math.max(4, bucket.outflowHeight) : 0}%` }}
                      title={`${labels.outflowLegend}: ${amountString(bucket.outflow)}`}
                    />
                  </Box>
                  <Typography>{bucket.label}</Typography>
                </Box>
              ))}
            </Box>
          )}
          <Typography className="reports-chart-disclaimer">{labels.trendDisclaimer}</Typography>
        </Paper>
      </Box>

      <Box className="reports-secondary-grid reports-bottom-grid">
        <Paper
          elevation={0}
          className="reports-analytics-card reports-activity-card"
          key={`${reportAnimationKey}-activity-card`}
        >
          <Box className="reports-section-heading">
            <Box className="reports-card-icon reports-icon-muted"><SwapHoriz /></Box>
            <Box>
              <Typography className="reports-section-title">{labels.weeklyActivity}</Typography>
              <Typography className="reports-card-subtitle">{labels.activityDescription}</Typography>
            </Box>
          </Box>
          <Box className="reports-activity-summary">
            <Box><Typography>{labels.activityVolume}</Typography><strong>{amountString(activityTotal)}</strong></Box>
            <Box><Typography>{labels.transactionCount}</Typography><strong>{activityCounts}</strong></Box>
            <Box><Typography>{labels.mostActiveDay}</Typography><strong>{mostActiveDay?.count ? mostActiveDay.label : "—"}</strong></Box>
          </Box>
          {activityCounts === 0 ? (
            <Box className="reports-chart-empty">{labels.noActivity}</Box>
          ) : (
            <Box
              className="reports-activity-chart"
              key={`${period}-${localDateKey(range.start)}-${localDateKey(range.end)}-activity`}
              role="img"
              aria-label={labels.activityAccessibleDescription}
            >
              {activityDays.map((day) => (
                <Box className="reports-activity-column" key={localDateKey(day.date)}>
                  <Typography>{day.count || ""}</Typography>
                  <i
                    className="activity-volume-bar"
                    style={{ height: `${day.amount ? Math.max(5, day.height) : 0}%` }}
                    title={`${day.count} · ${amountString(day.amount)}`}
                  />
                  <Typography>{day.label}</Typography>
                </Box>
              ))}
            </Box>
          )}
        </Paper>

        <Paper
          elevation={0}
          className="reports-analytics-card reports-recent-card"
          key={`${reportAnimationKey}-recent`}
        >
          <Box className="reports-section-heading reports-recent-heading">
            <Box>
              <Typography className="reports-section-title">{labels.recentTransactions}</Typography>
              <Typography className="reports-card-subtitle">{labels.recentTransactionsDescription}</Typography>
            </Box>
            {withinRange.length > 5 && (
              <Button
                className="reports-see-all"
                onClick={() => setShowAllTransactions((current) => !current)}
              >
                {showAllTransactions ? labels.showFewer : labels.seeAllTransactions}
              </Button>
            )}
          </Box>
          {withinRange.length === 0 ? (
            <Box className="reports-transactions-empty">
              <Box className="reports-empty-icon"><AccountBalanceWalletOutlined /></Box>
              <Typography className="reports-empty-title">{labels.noTransactionsYet}</Typography>
              <Typography>{labels.noTransactionsDescription}</Typography>
              <Button onClick={() => onSelectPage("Transactions", "received")}>{labels.addFirstRecord}</Button>
            </Box>
          ) : (
            <Box className="reports-transaction-list">
              {visibleTransactions.map((transaction) => (
                <Box className={`reports-transaction-row transaction-${transaction.type}`} key={transaction.id}>
                  <Box className="reports-transaction-icon">{cardIcon[transaction.type]}</Box>
                  <Box className="reports-transaction-copy">
                    <Typography className="reports-transaction-description">{transaction.description}</Typography>
                    <Typography className="reports-transaction-meta">
                      {transaction.category}
                      {transaction.charge > 0 ? ` · ${labels.charge}: ${amountString(transaction.charge)}` : ""}
                      {" · "}{formatDate(transaction.date, language, { dateStyle: "medium", timeStyle: "short" })}
                    </Typography>
                  </Box>
                  <Box className="reports-transaction-amount">
                    <strong>{transaction.type === "received" ? "+" : "−"}{amountString(transactionValue(transaction))}</strong>
                    <span>{labels.statusUnavailable}</span>
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Paper>
      </Box>
      <Typography className="reports-source-note">{labels.recordedDataNote}</Typography>
    </Box>
  );
}

export default ReportsDashboard;
