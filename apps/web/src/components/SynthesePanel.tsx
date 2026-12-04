import { useState } from 'react';
import { Alert, Box, Button, Chip, Divider, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import { useSimulationStore } from '../store/simulation-store.ts';
import { ConfidenceBadge } from './ConfidenceBadge.tsx';
import type { ImportReportJson, SimulationResultJson } from '../types.ts';

/** localStorage key: the "Par où commencer ?" card is dismissed forever on this device (#62) */
const NEXT_STEPS_KEY = 'hes.next-steps-dismissed';

const LABEL_ORDER = ['A', 'B', 'C', 'D', 'E', 'F', 'G'] as const;

const LABEL_COLORS: Record<string, string> = {
  A: '#1a9850',
  B: '#66bd63',
  C: '#a6d96a',
  D: '#fee08b',
  E: '#fdae61',
  F: '#f46d43',
  G: '#d73027'
};

/**
 * The official French DPE étiquette: seven bars growing from A to G on the
 * regulatory green→red scale, the active class shown at full strength. The
 * class chip (with its data-testid) titles the scale.
 */
function Etiquette({
  kind,
  label,
  testId
}: Readonly<{ kind: 'Énergie' | 'Climat'; label: string; testId: string }>) {
  return (
    <Box sx={{ minWidth: 132 }}>
      <Chip
        label={`${kind} : ${label}`}
        data-testid={testId}
        sx={{ backgroundColor: LABEL_COLORS[label] ?? '#999', color: '#111', fontWeight: 700, mb: 1 }}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }} aria-hidden="true">
        {LABEL_ORDER.map((letter, index) => {
          const active = letter === label;
          return (
            <Box
              key={letter}
              sx={{
                height: 20,
                width: `${52 + index * 8}%`,
                backgroundColor: LABEL_COLORS[letter],
                opacity: active ? 1 : 0.28,
                outline: active ? '2px solid rgba(24, 43, 38, 0.55)' : 'none',
                outlineOffset: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Typography
                variant="caption"
                sx={{ fontWeight: active ? 800 : 600, color: '#111', lineHeight: 1 }}
              >
                {letter}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

/**
 * Latest simulation result summary, rendered at the top of the Synthèse tab:
 * the two DPE étiquettes (énergie / climat) and the key figures. The chips
 * keep their data-testids; the store owns the data.
 */
function SimulationSummary({ result }: { readonly result: SimulationResultJson }) {
  return (
    <Box data-testid="simulation-result" sx={{ mt: 3 }}>
      <Paper
        variant="outlined"
        sx={{
          p: 2.5,
          display: 'flex',
          gap: 4,
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          backgroundColor: 'rgba(28, 90, 74, 0.04)'
        }}
      >
        <Etiquette kind="Énergie" label={result.energyLabel} testId="energy-label" />
        <Etiquette kind="Climat" label={result.climateLabel} testId="climate-label" />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 200, flex: 1 }}>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {result.consumptionKwhM2An !== null && (
              <Chip
                label={`${result.consumptionKwhM2An} kWh/m².an`}
                data-testid="consumption-m2"
                variant="outlined"
              />
            )}
            {result.emissionsKgCo2M2An !== null && (
              <Chip
                label={`${result.emissionsKgCo2M2An} kg CO₂/m².an`}
                data-testid="emissions-m2"
                variant="outlined"
              />
            )}
          </Box>
          <Typography variant="body2" color="text.secondary" data-testid="simulation-detail">
            {result.consumptionKwh.toLocaleString('fr-FR')} kWh (5 usages) ·{' '}
            {result.emissionsKg.toLocaleString('fr-FR')} kg CO₂e · moteur Open3CL v{result.engineVersion} ·{' '}
            {new Date(result.createdAt).toLocaleString('fr-FR')}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}

/**
 * Synthèse tab of the workspace: DPE labels + key figures from the latest
 * simulation, and the inferred values of the import expressed in plain words.
 * Presentation only.
 */
export function SynthesePanel({
  report,
  onGoToScenarios
}: Readonly<{ report: ImportReportJson; onGoToScenarios: () => void }>) {
  const result = useSimulationStore((s) => s.result);
  const [showNextSteps, setShowNextSteps] = useState(() => {
    try {
      return localStorage.getItem(NEXT_STEPS_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const dismissNextSteps = (): void => {
    try {
      localStorage.setItem(NEXT_STEPS_KEY, '1');
    } catch {
      // private mode etc.: just hide for this render
    }
    setShowNextSteps(false);
  };

  return (
    <Paper sx={{ p: 3 }} data-testid="synthese-panel">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
        <Typography variant="h6" component="h2" sx={{ flexGrow: 1 }}>
          Synthèse — DPE {report.dpeNumber ?? 'inconnu'}
        </Typography>
        <Button variant="outlined" size="small" onClick={onGoToScenarios} data-testid="cta-test-renovation">
          Tester une rénovation
        </Button>
      </Box>

      {showNextSteps && (
        <Alert
          severity="info"
          sx={{ mt: 2 }}
          data-testid="next-steps-card"
          onClose={dismissNextSteps}
          closeText="Ne plus afficher"
        >
          <Typography variant="subtitle2">Par où commencer ?</Typography>
          <List dense disablePadding>
            <ListItem disableGutters dense>
              <ListItemText primary="1. Voir la synthèse du DPE (cet onglet)" />
            </ListItem>
            <ListItem disableGutters dense>
              <ListItemText primary="2. Tester une rénovation (onglet Scénarios, sans modifier le bâtiment)" />
            </ListItem>
            <ListItem disableGutters dense>
              <ListItemText primary="3. Corriger un élément si une valeur DPE semble fausse (onglet Corriger le bâtiment)" />
            </ListItem>
          </List>
        </Alert>
      )}
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {report.parsedFields.length} champs lus · {report.unrecognizedFields.length} chemins non reconnus ·{' '}
        {report.missingFields.length} champs absents
      </Typography>
      {/* US 7 / F6: the estimated values are aggregated here, in one place,
          instead of confidence chips repeated on every element row */}
      <Typography variant="body2" sx={{ mt: 0.5 }} data-testid="synthese-confidence-summary">
        {report.parsedFields.length} valeurs mesurées par le DPE · {report.inferredFields.length} valeurs estimées — à
        vérifier
      </Typography>

      {result !== null ? (
        <SimulationSummary result={result} />
      ) : (
        <Alert severity="info" sx={{ mt: 2 }} data-testid="simulation-empty">
          Aucune simulation pour le moment — lancez « Lancer la simulation » depuis l&apos;en-tête de l&apos;espace
          de travail.
        </Alert>
      )}

      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle1" data-testid="synthese-inferred">
        Valeurs estimées ({report.inferredFields.length}) — jamais présentées comme mesurées
      </Typography>
      {report.inferredFields.length === 0 ? (
        <Alert severity="info" sx={{ mt: 1 }}>
          Aucune valeur estimée : toutes les valeurs proviennent du DPE.
        </Alert>
      ) : (
        <List dense sx={{ maxHeight: 260, overflow: 'auto' }} data-testid="synthese-inferred-list">
          {report.inferredFields.map((field, index) => (
            <ListItem key={field.path} data-testid="synthese-inferred-item">
              <ListItemText
                primary={JSON.stringify(field.value)}
                secondary={
                  <ConfidenceBadge
                    value={{
                      value: field.value,
                      source: field.source,
                      confidence: field.confidence,
                      importDate: field.importDate
                    }}
                    testId={`synthese-inferred-source-${index}`}
                  />
                }
              />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
}
