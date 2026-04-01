import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  TextField,
} from '@mui/material';
import {
  Description as DescriptionIcon,
  CheckCircle as CheckCircleIcon,
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  CalendarMonth as CalendarMonthIcon,
  BarChart as BarChartIcon,
  ShowChart as ShowChartIcon,
  AccountBalance as AccountBalanceIcon,
} from '@mui/icons-material';
import SecretarySidebar from '../../components/SecretarySidebar';
import { useNavigate } from 'react-router-dom';

function getSchoolYears(count = 5) {
  const now = new Date();
  const currentYear = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
  return Array.from({ length: count }, (_, i) => {
    const start = currentYear - (count - 1 - i);
    return `${start}-${start + 1}`;
  }).reverse();
}

function safeNumber(val: any) {
  const n = Number(val);
  return isNaN(n) ? 0 : n;
}

const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];

const Payments = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<any[]>([]);
  const [schoolYear, setSchoolYear] = useState('2024-2025');
  const [availableYears] = useState<string[]>(getSchoolYears(5));
  const [paymentsSummary, setPaymentsSummary] = useState<any>(null);
  const [customPeriod, setCustomPeriod] = useState(false);
  const nowForDefault = new Date();
  const [periodStart, setPeriodStart] = useState<string>(() => {
    const d = new Date(nowForDefault.getFullYear(), nowForDefault.getMonth(), 1);
    return d.toISOString().slice(0, 10);
  });
  const [periodEnd, setPeriodEnd] = useState<string>(() => nowForDefault.toISOString().slice(0, 10));

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    fetch(`https://baptisteshalom.ci/api/payments?school_year=${schoolYear}`, {
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
    })
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => {
        if (Array.isArray(data)) {
          setPayments(data.map((p: any) => ({
            ...p,
            amount: safeNumber(p.amount),
            payment_date: p.payment_date || p.date || p.created_at
          })));
        } else setPayments([]);
      })
      .catch(() => setPayments([]));

    fetch(`https://baptisteshalom.ci/api/payments/summary?school_year=${schoolYear}`, {
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
    })
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => {
        if (data && typeof data === 'object') setPaymentsSummary(data);
        else setPaymentsSummary(null);
      })
      .catch(() => setPaymentsSummary(null));
  }, [schoolYear]);

  const totalDue = useMemo(() => {
    if (!paymentsSummary) return 0;
    return safeNumber(paymentsSummary.expected_assigned) + safeNumber(paymentsSummary.expected_unassigned);
  }, [paymentsSummary]);

  const totalPaid = useMemo(() => safeNumber(paymentsSummary?.total_paid), [paymentsSummary]);
  const remainingBalance = useMemo(() => {
    if (!paymentsSummary) return 0;
    return safeNumber(paymentsSummary.remaining_assigned) + safeNumber(paymentsSummary.remaining_unassigned);
  }, [paymentsSummary]);

  // Ne compter que les paiements "completed" ou "paid" pour être cohérent avec l'API summary
  const completedPayments = useMemo(() => {
    return payments.filter(p => {
      const s = (p.status || '').toString().toLowerCase();
      return s === 'completed' || s === 'paid' || s === 'payé';
    });
  }, [payments]);

  // En période personnalisée : filtrer par date de début et fin
  const paymentsInPeriod = useMemo(() => {
    if (!customPeriod || !periodStart || !periodEnd) return completedPayments;
    const start = new Date(periodStart);
    start.setHours(0, 0, 0, 0);
    const end = new Date(periodEnd);
    end.setHours(23, 59, 59, 999);
    const startT = start.getTime();
    const endT = end.getTime();
    return completedPayments.filter(p => {
      const t = p.payment_date ? new Date(p.payment_date).getTime() : 0;
      return !isNaN(t) && t >= startT && t <= endT;
    });
  }, [customPeriod, periodStart, periodEnd, completedPayments]);

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYearNum = now.getFullYear();

  const paymentsThisMonth = useMemo(() => {
    return paymentsInPeriod.filter(p => {
      const d = p.payment_date ? new Date(p.payment_date) : null;
      if (!d || isNaN(d.getTime())) return false;
      return d.getMonth() === currentMonth && d.getFullYear() === currentYearNum;
    });
  }, [paymentsInPeriod, currentMonth, currentYearNum]);

  const amountThisMonth = useMemo(() => paymentsThisMonth.reduce((s, p) => s + p.amount, 0), [paymentsThisMonth]);
  const totalPaidInPeriod = useMemo(() => paymentsInPeriod.reduce((s, p) => s + p.amount, 0), [paymentsInPeriod]);
  const collectPercent = useMemo(() => {
    if (totalDue <= 0) return 0;
    const paid = customPeriod ? totalPaidInPeriod : totalPaid;
    return Math.round((paid / totalDue) * 100);
  }, [totalDue, totalPaid, totalPaidInPeriod, customPeriod]);

  const last3MonthsData = useMemo(() => {
    const result: { month: string; amount: number; year: number }[] = [];
    for (let i = 0; i < 3; i++) {
      const d = new Date(currentYearNum, currentMonth - i, 1);
      const monthLabel = MOIS[d.getMonth()];
      const amount = paymentsInPeriod
        .filter(p => {
          const pd = p.payment_date ? new Date(p.payment_date) : null;
          return pd && !isNaN(pd.getTime()) && pd.getMonth() === d.getMonth() && pd.getFullYear() === d.getFullYear();
        })
        .reduce((s, p) => s + p.amount, 0);
      result.unshift({ month: monthLabel, amount, year: d.getFullYear() });
    }
    return result;
  }, [paymentsInPeriod, currentMonth, currentYearNum]);

  const totalLast3Months = useMemo(() => last3MonthsData.reduce((s, m) => s + m.amount, 0), [last3MonthsData]);

  const todayStart = useMemo(() => {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }, [now]);
  const todayEnd = todayStart + 24 * 60 * 60 * 1000 - 1;
  const twoDaysAgo = todayStart - 2 * 24 * 60 * 60 * 1000;
  const threeDaysAgo = todayStart - 3 * 24 * 60 * 60 * 1000;
  const weekStart = useMemo(() => {
    const d = new Date(now);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }, [now]);

  const periodStats = useMemo(() => {
    const withDate = (p: any) => p.payment_date ? new Date(p.payment_date).getTime() : 0;
    const inRange = (p: any, start: number, end: number) => { const t = withDate(p); return t >= start && t <= end && !isNaN(t); };
    return [
      {
        label: "Aujourd'hui",
        amount: paymentsInPeriod.filter(p => inRange(p, todayStart, todayEnd)).reduce((s, p) => s + p.amount, 0),
        count: paymentsInPeriod.filter(p => inRange(p, todayStart, todayEnd)).length
      },
      {
        label: '2 derniers jours',
        amount: paymentsInPeriod.filter(p => inRange(p, twoDaysAgo, todayEnd)).reduce((s, p) => s + p.amount, 0),
        count: paymentsInPeriod.filter(p => inRange(p, twoDaysAgo, todayEnd)).length
      },
      {
        label: '3 derniers jours',
        amount: paymentsInPeriod.filter(p => inRange(p, threeDaysAgo, todayEnd)).reduce((s, p) => s + p.amount, 0),
        count: paymentsInPeriod.filter(p => inRange(p, threeDaysAgo, todayEnd)).length
      },
      {
        label: 'Cette semaine',
        amount: paymentsInPeriod.filter(p => inRange(p, weekStart, todayEnd)).reduce((s, p) => s + p.amount, 0),
        count: paymentsInPeriod.filter(p => inRange(p, weekStart, todayEnd)).length
      }
    ];
  }, [paymentsInPeriod, todayStart, todayEnd, twoDaysAgo, threeDaysAgo, weekStart]);

  const weekDetails = useMemo(() => {
    const byDay: { date: Date; label: string; amount: number; count: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(weekStart + i * 24 * 60 * 60 * 1000);
      const dayEnd = d.getTime() + 24 * 60 * 60 * 1000 - 1;
      const dayPayments = paymentsInPeriod.filter(p => {
        const t = p.payment_date ? new Date(p.payment_date).getTime() : 0;
        return !isNaN(t) && t >= d.getTime() && t <= dayEnd;
      });
      const amount = dayPayments.reduce((s, p) => s + p.amount, 0);
      if (amount > 0 || d.getTime() <= now.getTime()) {
        byDay.push({
          date: d,
          label: `${JOURS[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()].toLowerCase()}`,
          amount,
          count: dayPayments.length
        });
      }
    }
    return byDay.filter(d => d.date.getTime() <= now.getTime() + 24 * 60 * 60 * 1000).reverse();
  }, [paymentsInPeriod, weekStart, now]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <SecretarySidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, width: '100%', backgroundColor: '#f5f7fa' }}>
        {/* En-tête */}
        <Box sx={{ mb: 3, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 1 }}>
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel>Année scolaire</InputLabel>
                <Select value={schoolYear} label="Année scolaire" onChange={e => setSchoolYear(e.target.value)}>
                  {availableYears.map(y => <MenuItem key={y} value={y}>{y}</MenuItem>)}
                </Select>
              </FormControl>
              <FormControlLabel
                control={<Checkbox checked={customPeriod} onChange={e => setCustomPeriod(e.target.checked)} />}
                label="Période personnalisée"
              />
              {customPeriod && (
                <>
                  <TextField
                    size="small"
                    label="Du"
                    type="date"
                    value={periodStart}
                    onChange={e => setPeriodStart(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={{ width: 150 }}
                  />
                  <TextField
                    size="small"
                    label="Au"
                    type="date"
                    value={periodEnd}
                    onChange={e => setPeriodEnd(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={{ width: 150 }}
                  />
                </>
              )}
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#1565c0' }}>
              Suivi de la comptabilité de l'établissement
            </Typography>
            <Typography variant="body1" sx={{ color: '#666', mt: 0.5 }}>
              Suivi financier complet de l'établissement scolaire
            </Typography>
          </Box>
        </Box>

        {/* 4 cartes principales */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#1565c0', color: 'white' }}>
              <CardContent>
                <DescriptionIcon sx={{ fontSize: 40, opacity: 0.9, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 700 }}>{totalDue.toLocaleString('fr-FR')} FCFA</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>Montant total dû</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#2e7d32', color: 'white' }}>
              <CardContent>
                <CheckCircleIcon sx={{ fontSize: 40, opacity: 0.9, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {(customPeriod ? totalPaidInPeriod : totalPaid).toLocaleString('fr-FR')} FCFA
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {customPeriod ? 'Montant versé sur la période' : 'Montant total versé'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#ed6c02', color: 'white' }}>
              <CardContent>
                <TrendingUpIcon sx={{ fontSize: 40, opacity: 0.9, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 700 }}>{amountThisMonth.toLocaleString('fr-FR')} FCFA</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {customPeriod ? 'Paiements sur la période' : 'Paiements du mois'}
                </Typography>
                <Typography variant="caption" sx={{ display: 'block', mt: 0.5 }}>{collectPercent}% collecté</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#c62828', color: 'white' }}>
              <CardContent>
                <WarningIcon sx={{ fontSize: 40, opacity: 0.9, mb: 1 }} />
                <Typography variant="h5" sx={{ fontWeight: 700 }}>{remainingBalance.toLocaleString('fr-FR')} FCFA</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>Solde restant</Typography>
                <Button
                  size="small"
                  variant="outlined"
                  sx={{ mt: 1, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
                  onClick={() => navigate('/secretary/payment-modalities')}
                >
                  À recouvrer
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Évolution des paiements - 3 derniers mois */}
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#333', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <BarChartIcon /> Évolution des paiements - 3 derniers mois
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={3}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#e3f2fd' }}>
              <CardContent>
                <CalendarMonthIcon sx={{ fontSize: 36, color: '#1565c0', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1565c0' }}>{totalLast3Months.toLocaleString('fr-FR')} FCFA</Typography>
                <Typography variant="body2" color="text.secondary">Total 3 derniers mois</Typography>
                <Typography variant="caption" display="block" color="text.secondary">Somme des paiements des 3 derniers mois</Typography>
              </CardContent>
            </Card>
          </Grid>
          {last3MonthsData.map((m, i) => (
            <Grid item xs={12} md={3} key={m.month}>
              <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#fce4ec' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#c2185b' }}>{m.amount.toLocaleString('fr-FR')} FCFA</Typography>
                  <Typography variant="body2" color="text.secondary">{m.month}</Typography>
                  <Typography variant="caption" display="block" color="text.secondary">
                    {totalLast3Months > 0 ? Math.round((m.amount / totalLast3Months) * 100) : 0}% du total
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* États financiers par période */}
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#333', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <ShowChartIcon /> États financiers par période
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {periodStats.map((p, i) => (
            <Grid item xs={12} sm={6} md={3} key={p.label}>
              <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: i === 0 ? '#e3f2fd' : i === 1 ? '#fce4ec' : i === 2 ? '#fff3e0' : '#e8f5e9' }}>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">{p.label}</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{p.amount.toLocaleString('fr-FR')} FCFA</Typography>
                  <Typography variant="caption" color="text.secondary">{p.count} paiement(s)</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Détails de cette semaine */}
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#2e7d32', mb: 2 }}>
          Détails de cette semaine
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {weekDetails.map((d) => (
            <Grid item xs={12} sm={6} md={3} key={d.label}>
              <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#e3f2fd' }}>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">{d.label}</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{d.amount.toLocaleString('fr-FR')} FCFA</Typography>
                  <Typography variant="caption" color="text.secondary">{d.count} paiement(s)</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Résumé détaillé des paiements */}
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#333', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <AccountBalanceIcon /> Résumé détaillé des paiements
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#e3f2fd' }}>
              <CardContent>
                <DescriptionIcon sx={{ fontSize: 36, color: '#1565c0', mb: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Montant total de scolarité dû</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1565c0' }}>{totalDue.toLocaleString('fr-FR')} FCFA</Typography>
                <Typography variant="caption" color="text.secondary">Montant total que tous les élèves doivent payer</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#e8f5e9' }}>
              <CardContent>
                <DescriptionIcon sx={{ fontSize: 36, color: '#2e7d32', mb: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {customPeriod ? 'Montant versé sur la période' : 'Montant total de scolarité versé'}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#2e7d32' }}>
                  {(customPeriod ? totalPaidInPeriod : totalPaid).toLocaleString('fr-FR')} FCFA
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {customPeriod ? 'Montant payé dans la période sélectionnée' : 'Montant total déjà payé par tous les élèves'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 2, boxShadow: 2, backgroundColor: '#fff3e0' }}>
              <CardContent>
                <CalendarMonthIcon sx={{ fontSize: 36, color: '#ed6c02', mb: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {customPeriod ? 'Paiements sur la période' : 'Paiements du mois en cours'}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#ed6c02' }}>{amountThisMonth.toLocaleString('fr-FR')} FCFA</Typography>
                <Typography variant="caption" color="text.secondary">
                  {customPeriod ? 'Montant total payé dans la période' : 'Montant total payé ce mois-ci'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

      </Box>
    </Box>
  );
};

export default Payments;
