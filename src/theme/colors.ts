export type SessionMode = 'focus' | 'shortBreak' | 'longBreak';

export const palette = {
  ink: '#0B1210',
  inkElevated: '#121A17',
  mist: '#D7E3DC',
  mistMuted: 'rgba(215, 227, 220, 0.62)',
  mistFaint: 'rgba(215, 227, 220, 0.28)',
  ember: '#E36A3F',
  emberSoft: '#F0A27A',
  sage: '#6FA88A',
  sageSoft: '#A7CFB8',
  tide: '#3D7A8C',
  tideSoft: '#7EB4C4',
  line: 'rgba(215, 227, 220, 0.14)',
  danger: '#D35A4A',
};

export const modeTheme: Record<
  SessionMode,
  {
    label: string;
    accent: string;
    accentSoft: string;
    glow: string;
    gradient: [string, string, string];
  }
> = {
  focus: {
    label: 'Focus',
    accent: palette.ember,
    accentSoft: palette.emberSoft,
    glow: 'rgba(227, 106, 63, 0.28)',
    gradient: ['#0B1210', '#16110E', '#1A1410'],
  },
  shortBreak: {
    label: 'Short break',
    accent: palette.sage,
    accentSoft: palette.sageSoft,
    glow: 'rgba(111, 168, 138, 0.28)',
    gradient: ['#0B1210', '#0E1612', '#101A14'],
  },
  longBreak: {
    label: 'Long break',
    accent: palette.tide,
    accentSoft: palette.tideSoft,
    glow: 'rgba(61, 122, 140, 0.28)',
    gradient: ['#0B1210', '#0C1418', '#0E171B'],
  },
};
