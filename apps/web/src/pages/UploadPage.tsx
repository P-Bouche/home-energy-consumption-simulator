import { useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  LinearProgress,
  Paper,
  Typography
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import ViewInArOutlinedIcon from '@mui/icons-material/ViewInArOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import { useImportStore } from '../store/import-store.ts';
import { WorkspaceShell } from '../components/WorkspaceShell.tsx';
import { BuildingLabel } from '../components/BuildingLabel.tsx';

const STEPS: readonly { icon: React.ReactNode; text: string }[] = [
  { icon: <DescriptionOutlinedIcon fontSize="small" />, text: 'Import du DPE XML' },
  { icon: <ViewInArOutlinedIcon fontSize="small" />, text: 'Reconstruction 3D du bâtiment' },
  { icon: <BoltOutlinedIcon fontSize="small" />, text: 'Simulation Open3CL réglementaire' }
];

/**
 * Upload page (visual redesign): a centered hero with the product promise and
 * a large drag-and-drop dropzone, then file picker → POST /api/imports/dpe →
 * tabbed workspace. No business logic here: the store owns the flow.
 */
export function UploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const status = useImportStore((s) => s.status);
  const error = useImportStore((s) => s.error);
  const report = useImportStore((s) => s.report);
  const buildingId = useImportStore((s) => s.buildingId);
  const upload = useImportStore((s) => s.upload);

  const onFileSelected = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = event.target.files?.[0];
    if (file === undefined) return;
    setFileName(file.name);
    const content = await file.text();
    await upload(file.name, content);
  };

  const onDrop = async (event: React.DragEvent<HTMLDivElement>): Promise<void> => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer.files[0];
    if (file === undefined) return;
    setFileName(file.name);
    const content = await file.text();
    await upload(file.name, content);
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto' }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            py: 0.5,
            borderRadius: 999,
            backgroundColor: 'rgba(28, 90, 74, 0.08)',
            color: 'primary.dark',
            mb: 2
          }}
        >
          <BoltOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Jumeau numérique résidentiel
          </Typography>
        </Box>
        <Typography variant="h4" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, lineHeight: 1.15 }}>
          Importez un DPE, explorez votre logement en 3D
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 2, maxWidth: 560, mx: 'auto' }}>
          Le fichier DPE est importé dans le modèle Building et persisté ; chaque valeur inférée est accompagnée
          de sa source, son score de confiance et sa date d&apos;import.
        </Typography>
      </Box>

      <Paper
        variant="outlined"
        onDragOver={(event) => {
          event.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => void onDrop(event)}
        sx={{
          mt: 4,
          p: { xs: 3, md: 5 },
          borderStyle: 'dashed',
          borderWidth: 2,
          borderColor: dragOver ? 'primary.main' : 'divider',
          backgroundColor: dragOver ? 'rgba(28, 90, 74, 0.05)' : 'background.paper',
          textAlign: 'center',
          transition: 'border-color 150ms ease, background-color 150ms ease'
        }}
        data-testid="dropzone"
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
            mb: 2
          }}
        >
          <CloudUploadIcon fontSize="large" />
        </Box>
        <Typography variant="h6" component="p">
          Glissez-déposez votre fichier DPE (XML)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          ou
        </Typography>
        <Box sx={{ mt: 2, display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          <input
            ref={inputRef}
            type="file"
            accept=".xml,text/xml,application/xml"
            style={{ display: 'none' }}
            data-testid="file-input"
            onChange={(event) => void onFileSelected(event)}
          />
          <Button
            variant="contained"
            size="large"
            startIcon={<CloudUploadIcon />}
            onClick={() => inputRef.current?.click()}
            disabled={status === 'uploading'}
          >
            Choisir un fichier DPE…
          </Button>
          {fileName !== null && (
            <Chip icon={<InsertDriveFileOutlinedIcon />} label={fileName} variant="outlined" />
          )}
        </Box>
      </Paper>

      <Box
        sx={{
          mt: 3,
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: { xs: 1, sm: 3 },
          color: 'text.secondary'
        }}
      >
        {STEPS.map((step) => (
          <Box key={step.text} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            {step.icon}
            <Typography variant="body2">{step.text}</Typography>
          </Box>
        ))}
      </Box>

      {status === 'uploading' && <LinearProgress sx={{ mt: 3 }} />}
      {status === 'error' && (
        <Alert severity="error" sx={{ mt: 3 }} data-testid="upload-error">
          {error}
        </Alert>
      )}
      {status === 'done' && report !== null && buildingId !== null && (
        <>
          <Alert severity="success" sx={{ mt: 3 }} data-testid="upload-success">
            Bâtiment importé : <BuildingLabel buildingId={buildingId} dpeNumber={report.dpeNumber} />
          </Alert>
          <WorkspaceShell buildingId={buildingId} report={report} />
        </>
      )}
    </Container>
  );
}
