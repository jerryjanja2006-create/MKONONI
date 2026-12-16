import { Alert, Box, Button, Paper, TextField, Typography } from "@mui/material";
import AccountBalanceWalletOutlined from "@mui/icons-material/AccountBalanceWalletOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import ChevronRight from "@mui/icons-material/ChevronRight";
import CreditCardOutlined from "@mui/icons-material/CreditCardOutlined";
import LightbulbOutlined from "@mui/icons-material/LightbulbOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import SwapHoriz from "@mui/icons-material/SwapHoriz";
import TrendingDownOutlined from "@mui/icons-material/TrendingDownOutlined";

function TransactionFieldGrid({ fields, values, onChange, className }) {
  return (
    <Box className={`transaction-form-grid ${className}`}>
      {fields.map(({ key, label, type, inputMode, placeholder, multiline }) => {
        const slotProps = {};
        if (type === "datetime-local") slotProps.inputLabel = { shrink: true };
        if (inputMode) slotProps.htmlInput = { inputMode };

        return (
          <TextField
            key={key}
            fullWidth
            label={label}
            type={type}
            value={values[key]}
            onChange={onChange(key)}
            placeholder={placeholder}
            multiline={multiline}
            minRows={multiline ? 1 : undefined}
            slotProps={slotProps}
          />
        );
      })}
    </Box>
  );
}

function MoneyOutControls({ category, onChange, totals, counts, text }) {
  const isTransfer = category === "transferred";
  const Icon = isTransfer ? SwapHoriz : PaymentsOutlined;
  const options = [["transferred", text.moneyTransferred], ["withdrawn", text.moneyWithdrawn]];
  const summary = isTransfer
    ? [
        [text.amountTransferred, `TSh ${totals.transferred}`],
        [text.transferHistory, counts.transfers],
        [text.withdrawalHistory, counts.withdrawals],
      ]
    : [
        [text.amountWithdrawn, `TSh ${totals.withdrawn}`],
        [text.withdrawalHistory, counts.withdrawals],
        [text.transferHistory, counts.transfers],
      ];

  return (
    <>
      <Box className="money-out-form-heading">
        <Box className="money-out-form-icon"><Icon /></Box>
        <Box>
          <Typography className="money-out-form-title">
            {isTransfer ? text.moneyTransferred : text.moneyWithdrawn}
          </Typography>
          <Typography className="money-out-form-description">{text.moneyOutDescription}</Typography>
        </Box>
      </Box>
      <Box className="money-out-categories" role="tablist" aria-label={text.moneyOut}>
        {options.map(([value, label]) => (
          <Button
            key={value}
            className={category === value ? "category-active" : ""}
            onClick={() => onChange(value)}
            role="tab"
            aria-selected={category === value}
          >
            {label}
          </Button>
        ))}
      </Box>
      <Box className="money-out-summary-strip">
        {summary.map(([label, value]) => (
          <Box key={label}>
            <Typography className="money-out-summary-label">{label}</Typography>
            <Typography className="money-out-summary-value">{value}</Typography>
          </Box>
        ))}
      </Box>
    </>
  );
}

function HistoryHeading({ title, count }) {
  return (
    <Box className="history-heading">
      <Box>
        <Typography className="history-eyebrow">MONEY OUT</Typography>
        <Typography variant="h6" fontWeight={800}>{title}</Typography>
      </Box>
      {count > 0 && <Typography className="history-count">{count} records</Typography>}
    </Box>
  );
}

function MoneyOutRecordCard({ item, type, amountLabel, icon, fields }) {
  return (
    <Paper elevation={0} className={`transaction-item ${type}-history-card`}>
      <Box className={`${type}-card-amount`}>
        <Typography className={`${type}-card-icon`}>{icon}</Typography>
        <Box>
          <Typography className="transaction-item-label">{amountLabel}</Typography>
          <Typography className={`${type}-card-value`}>TSh {item.amount}</Typography>
        </Box>
        <Typography className={`${type}-status`}>Completed</Typography>
      </Box>
      <Box className={`${type}-card-details`}>
        {fields.map(([label, key, format]) => {
          const value = format === "dateTime" ? item[key].replace("T", " ") : item[key];
          return (
            <Box key={key}>
              <Typography className="transaction-item-label">{label}</Typography>
              <Typography fontWeight={key === "balance" || key === "recipientName" ? 700 : undefined}>
                {format === "currency" ? "TSh " : ""}{value}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}

function FinanceWorkspace({
  view,
  text,
  onSelectPage,
  receivedTransactions,
  transferTotal,
  withdrawalTotal,
  transfers,
  withdrawals,
  receivedPayment,
  transfer,
  withdrawal,
  onReceivedChange,
  onTransferChange,
  onWithdrawalChange,
  onAddReceivedPayment,
  onAddTransfer,
  onAddWithdrawal,
  notice,
  onDismissNotice,
  moneyOutCategory,
  onCategoryChange,
}) {
  const receivedFields = [
    { key: "amount", label: text.amountReceived, inputMode: "decimal", placeholder: "0" },
    { key: "senderName", label: text.senderName },
    { key: "senderAccount", label: text.senderAccount },
    { key: "reference", label: text.transactionReference },
    { key: "dateTime", label: text.transactionDateTime, type: "datetime-local" },
    { key: "recipientAccount", label: text.recipientAccount },
    { key: "balance", label: text.newBalance, inputMode: "decimal", placeholder: "0" },
    { key: "description", label: text.transactionDescription, multiline: true },
  ];
  const transferFields = [
    { key: "dateTime", label: text.transferDateTime, type: "datetime-local" },
    { key: "amount", label: text.amountTransferred, inputMode: "decimal" },
    { key: "recipientName", label: text.recipientName },
    { key: "recipientAccount", label: text.recipientAccountPhone },
    { key: "recipientBank", label: text.recipientBankNetwork },
    { key: "reference", label: text.transferReference },
    { key: "charges", label: text.transferCharges, inputMode: "decimal" },
    { key: "balance", label: text.remainingBalance, inputMode: "decimal" },
  ];
  const withdrawalFields = [
    { key: "dateTime", label: text.withdrawalDateTime, type: "datetime-local" },
    { key: "amount", label: text.amountWithdrawn, inputMode: "decimal" },
    { key: "method", label: text.withdrawalMethod },
    { key: "account", label: text.accountOrCardUsed },
    { key: "reference", label: text.withdrawalReference },
    { key: "charges", label: text.withdrawalCharges, inputMode: "decimal" },
    { key: "balance", label: text.remainingBalance, inputMode: "decimal" },
  ];
  const transferHistoryFields = [
    [text.recipientName, "recipientName"],
    [text.remainingBalance, "balance", "currency"],
    [text.transferDateTime, "dateTime", "dateTime"],
    [text.recipientAccountPhone, "recipientAccount"],
    [text.recipientBankNetwork, "recipientBank"],
    [text.transferReference, "reference"],
    [text.transferCharges, "charges", "currency"],
  ];
  const withdrawalHistoryFields = [
    [text.remainingBalance, "balance", "currency"],
    [text.withdrawalDateTime, "dateTime", "dateTime"],
    [text.withdrawalMethod, "method"],
    [text.accountOrCardUsed, "account"],
    [text.withdrawalReference, "reference"],
    [text.withdrawalCharges, "charges", "currency"],
  ];
  const receivedTotal = receivedTransactions.reduce(
    (sum, item) => sum + (Number.parseFloat(item.amount) || 0),
    0,
  );

  const renderReports = () => {
    const reportCards = [
      { title: text.reportIncome, detail: text.reportIncomeDetail, icon: <AccountBalanceWalletOutlined />, style: "income", value: receivedTotal, mode: "received" },
      { title: text.reportMoneyOut, detail: text.reportMoneyOutDetail, icon: <TrendingDownOutlined />, style: "money-out", mode: "moneyOut" },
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
            <Paper
              key={card.style}
              elevation={0}
              component={card.mode ? "button" : "article"}
              type={card.mode ? "button" : undefined}
              role={card.mode ? "button" : undefined}
              tabIndex={card.mode ? 0 : undefined}
              onClick={card.mode ? () => onSelectPage("Transactions", card.mode) : undefined}
              onKeyDown={card.mode ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectPage("Transactions", card.mode);
                }
              } : undefined}
              className={`report-card report-card-${card.style}${card.mode ? " report-card-clickable" : ""}`}
              aria-label={card.mode === "received" ? text.receivedPayments : undefined}
            >
              <Box className="report-card-top">
                <Box className="report-card-icon">{card.icon}</Box>
                <Typography className="report-card-detail">{card.detail}</Typography>
              </Box>
              <Typography className="report-card-title">{card.title}</Typography>
              <Typography className="report-card-value">TSh {card.value ?? 0}</Typography>
              <Typography className="report-card-note">
                {card.mode === "received" && receivedTransactions.length > 0
                  ? `${receivedTransactions.length} ${text.receivedPayments.toLowerCase()}`
                  : text.noRecords}
              </Typography>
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

  const renderReceivedPayments = () => (
    <Box className="card-workspace received-payment-workspace">
      <Box className="workspace-heading">
        <Box>
          <Typography className="eyebrow">{text.yourAccount}</Typography>
          <Typography variant="h4" className="page-title">{text.receivedPayments}</Typography>
          <Typography className="page-description">{text.receivedPaymentsDescription}</Typography>
        </Box>
        <Button className="back-button" onClick={() => onSelectPage("Reports")}>
          <ChevronRight className="back-chevron" /> {text.backToReports}
        </Button>
      </Box>
      <Paper elevation={0} className="transaction-panel received-transaction-panel">
        <Box component="form" onSubmit={onAddReceivedPayment} className="transaction-form">
          <Box className="received-form-heading">
            <Box className="received-form-icon"><AccountBalanceWalletOutlined /></Box>
            <Box>
              <Typography className="received-form-title">{text.receivedPayments}</Typography>
              <Typography className="received-form-description">{text.receivedPaymentsDescription}</Typography>
            </Box>
          </Box>
          <Box className="received-summary-strip">
            <Box>
              <Typography className="received-summary-label">{text.reportIncomeDetail}</Typography>
              <Typography className="received-summary-value">TSh {receivedTotal}</Typography>
            </Box>
            <Box>
              <Typography className="received-summary-label">{text.transactionHistory}</Typography>
              <Typography className="received-summary-value">{receivedTransactions.length}</Typography>
            </Box>
          </Box>
          <TransactionFieldGrid fields={receivedFields} values={receivedPayment} onChange={onReceivedChange} className="received-form-grid" />
          {notice && (
            <Alert severity={notice === "transactionSaved" ? "success" : "error"} onClose={onDismissNotice}>
              {notice === "transactionSaved" ? text.transactionSaved : text.missingTransaction}
            </Alert>
          )}
          <Button type="submit" variant="contained" className="add-card-button transaction-submit">{text.addTransaction}</Button>
        </Box>
        <Box className="transaction-history">
          <Typography variant="h6" fontWeight={700}>{text.transactionHistory}</Typography>
          {receivedTransactions.length === 0 ? (
            <Typography className="transaction-empty">{text.noTransactions}</Typography>
          ) : (
            <Box className="transaction-list">
              {receivedTransactions.map((transaction) => (
                <Paper key={transaction.id} elevation={0} className="transaction-item">
                  <Box className="transaction-item-main">
                    <Typography className="transaction-item-label">{text.senderName}</Typography>
                    <Typography fontWeight={700}>{transaction.senderName}</Typography>
                    <Typography className="transaction-item-reference">{transaction.reference}</Typography>
                  </Box>
                  <Box className="transaction-item-detail">
                    <Typography className="transaction-item-label">{text.amountReceived}</Typography>
                    <Typography className="transaction-item-amount">TSh {transaction.amount}</Typography>
                  </Box>
                  <Box className="transaction-item-detail">
                    <Typography className="transaction-item-label">{text.newBalance}</Typography>
                    <Typography>TSh {transaction.balance}</Typography>
                  </Box>
                  <Box className="transaction-item-detail">
                    <Typography className="transaction-item-label">{text.transactionDateTime}</Typography>
                    <Typography>{transaction.dateTime.replace("T", " ")}</Typography>
                  </Box>
                  <Box className="transaction-item-detail">
                    <Typography className="transaction-item-label">{text.senderAccountLabel}</Typography>
                    <Typography>{transaction.senderAccount}</Typography>
                  </Box>
                  <Box className="transaction-item-detail">
                    <Typography className="transaction-item-label">{text.recipientAccountLabel}</Typography>
                    <Typography>{transaction.recipientAccount}</Typography>
                  </Box>
                  <Box className="transaction-item-detail transaction-description-detail">
                    <Typography className="transaction-item-label">{text.transactionDescription}</Typography>
                    <Typography>{transaction.description}</Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );

  const renderMoneyOut = () => {
    const isTransfer = moneyOutCategory === "transferred";
    const records = isTransfer ? transfers : withdrawals;
    const fields = isTransfer ? transferFields : withdrawalFields;
    const historyFields = isTransfer ? transferHistoryFields : withdrawalHistoryFields;
    const form = isTransfer ? transfer : withdrawal;
    const onChange = isTransfer ? onTransferChange : onWithdrawalChange;
    const onSubmit = isTransfer ? onAddTransfer : onAddWithdrawal;
    const successNotice = isTransfer ? "transferSaved" : "withdrawalSaved";
    const historyTitle = isTransfer ? text.transferHistory : text.withdrawalHistory;
    const emptyMessage = isTransfer ? text.noTransfers : text.noWithdrawals;

    return (
      <Box className="card-workspace money-out-workspace">
        <Box className="workspace-heading">
          <Box>
            <Typography className="eyebrow">{text.yourAccount}</Typography>
            <Typography variant="h4" className="page-title">{text.moneyOut}</Typography>
            <Typography className="page-description">{text.moneyOutDescription}</Typography>
          </Box>
          <Button className="back-button" onClick={() => onSelectPage("Reports")}>
            <ChevronRight className="back-chevron" /> {text.backToReports}
          </Button>
        </Box>
        <Paper elevation={0} className="transaction-panel money-out-panel">
          <Box component="form" onSubmit={onSubmit} className="transaction-form">
            <MoneyOutControls
              category={moneyOutCategory}
              onChange={onCategoryChange}
              totals={{ transferred: transferTotal, withdrawn: withdrawalTotal }}
              counts={{ transfers: transfers.length, withdrawals: withdrawals.length }}
              text={text}
            />
            <TransactionFieldGrid fields={fields} values={form} onChange={onChange} className="money-out-form-grid" />
            {notice && (
              <Alert severity={notice === successNotice ? "success" : "error"} onClose={onDismissNotice}>
                {notice === successNotice ? (isTransfer ? text.transferSaved : text.withdrawalSaved) : text.missingTransaction}
              </Alert>
            )}
            <Button type="submit" variant="contained" className="add-card-button transaction-submit">
              {isTransfer ? text.addTransfer : text.addWithdrawal}
            </Button>
            <Box className="transaction-history">
              <HistoryHeading title={historyTitle} count={records.length} />
              {records.length === 0 ? (
                <Typography className="transaction-empty">{emptyMessage}</Typography>
              ) : (
                <Box className={`transaction-list ${isTransfer ? "transfer" : "withdrawal"}-history-list`}>
                  {records.map((item) => (
                    <MoneyOutRecordCard
                      key={item.id}
                      item={item}
                      type={isTransfer ? "transfer" : "withdrawal"}
                      amountLabel={isTransfer ? text.amountTransferred : text.amountWithdrawn}
                      icon={isTransfer ? <SwapHoriz /> : <PaymentsOutlined />}
                      fields={historyFields}
                    />
                  ))}
                </Box>
              )}
            </Box>
          </Box>
        </Paper>
      </Box>
    );
  };

  if (view === "reports") return renderReports();
  return view === "moneyOut" ? renderMoneyOut() : renderReceivedPayments();
}

export default FinanceWorkspace;
