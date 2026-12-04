import { describe, expect, it } from 'vitest';
import { theme } from '../src/theme.ts';

describe('theme (visual redesign, "Carnet énergétique")', () => {
  it('uses the paper/pine/amber palette — never the default MUI blue/purple', () => {
    expect(theme.palette.primary.main).toBe('#1c5a4a');
    expect(theme.palette.primary.main).not.toBe('#1976d2');
    expect(theme.palette.secondary.main).toBe('#c25e1e');
    expect(theme.palette.secondary.main).not.toBe('#9c27b0');
    expect(theme.palette.background.default).toBe('#f6f3ec');
    expect(theme.palette.mode).toBe('light');
  });

  it('sets borderRadius 12', () => {
    expect(theme.shape.borderRadius).toBe(12);
  });

  it('never uppercases button labels (French copy stays as written)', () => {
    expect(theme.typography.button?.textTransform).toBe('none');
  });

  it('pairs the Fraunces display serif with the Inter UI stack and safe fallbacks', () => {
    expect(theme.typography.h4?.fontFamily).toContain('Fraunces');
    expect(theme.typography.h4?.fontFamily).toContain('serif');
    expect(theme.typography.fontFamily).toContain('Inter');
    expect(theme.typography.fontFamily).toContain('Segoe UI');
    expect(theme.typography.fontFamily).toContain('sans-serif');
  });

  it('keeps one consistent Paper elevation for every surface', () => {
    expect(theme.components?.MuiPaper?.defaultProps?.elevation).toBe(1);
  });
});
