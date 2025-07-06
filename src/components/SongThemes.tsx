import { Box, Typography, Card, CardContent, Chip, Button, Divider } from '@mui/material';
import { songTheme_80Millionen } from '../data/song-themes/80-millionen';
import { songTheme_AlohaHejaHe } from '../data/song-themes/aloha-heja-he';
import { songTheme_ApplausApplaus } from '../data/song-themes/applaus-applaus';
import { songTheme_DasGroesste } from '../data/song-themes/das-groesste';
import { songTheme_DasIstDeinLeben } from '../data/song-themes/das-ist-dein-leben';
import { songTheme_Denkmal } from '../data/song-themes/denkmal';
import { songTheme_DiePerfekteWelle } from '../data/song-themes/die-perfekte-welle';
import { songTheme_EchtJunimond } from '../data/song-themes/echt-junimond';
import { songTheme_EchtWeinstDu } from '../data/song-themes/echt-weinst-du';
import { songTheme_EsIstVorbei } from '../data/song-themes/es-ist-vorbei';
import { songTheme_GlasperlenspielGeilesLeben } from '../data/song-themes/glasperlenspiel-geiles-leben';
import { songTheme_IchKenneNichts } from '../data/song-themes/ich-kenne-nichts';
import { songTheme_IrgendwieIrgendwoIrgendwann } from '../data/song-themes/irgendwie-irgendwo-irgendwann';
import { songTheme_Junge } from '../data/song-themes/junge';
import { songTheme_KeineLiebe } from '../data/song-themes/keine-liebe';
import { songTheme_Leuchtturm } from '../data/song-themes/leuchtturm';
import { songTheme_MajorTom } from '../data/song-themes/major-tom';
import { songTheme_MuenchenerFreiheitOhneDich } from '../data/song-themes/muenchener-freiheit-ohne-dich';
import { songTheme_SteinwolkeKatharine } from '../data/song-themes/steinwolke-katharine';
import { songTheme_TerraTitanic } from '../data/song-themes/terra-titanic';
import { songTheme_WirSindHeldenNurEinWort } from '../data/song-themes/wir-sind-helden-nur-ein-wort';

interface SongThemesProps {
  onBack: () => void;
}

// Aggregate all song themes
const allSongThemes = [
  songTheme_80Millionen,
  songTheme_AlohaHejaHe,
  songTheme_ApplausApplaus,
  songTheme_DasGroesste,
  songTheme_DasIstDeinLeben,
  songTheme_Denkmal,
  songTheme_DiePerfekteWelle,
  songTheme_EchtJunimond,
  songTheme_EchtWeinstDu,
  songTheme_EsIstVorbei,
  songTheme_GlasperlenspielGeilesLeben,
  songTheme_IchKenneNichts,
  songTheme_IrgendwieIrgendwoIrgendwann,
  songTheme_Junge,
  songTheme_KeineLiebe,
  songTheme_Leuchtturm,
  songTheme_MajorTom,
  songTheme_MuenchenerFreiheitOhneDich,
  songTheme_SteinwolkeKatharine,
  songTheme_TerraTitanic,
  songTheme_WirSindHeldenNurEinWort,
];

export const SongThemes = ({ onBack }: SongThemesProps) => {
  return (
    <Box sx={{ p: 4 }}>
      <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={onBack}>
        Back to Menu
      </Button>
      
      <Typography variant="h3" gutterBottom sx={{ textAlign: 'center', mb: 4 }}>
        Song Themes
      </Typography>
      
      <Typography variant="h5" sx={{ textAlign: 'center', mb: 2, color: 'text.secondary' }}>
        {allSongThemes.length} German Songs with Enhanced Context
      </Typography>
      
      <Typography variant="body1" sx={{ textAlign: 'center', mb: 4, color: 'text.secondary' }}>
        Explore German songs with detailed meanings, release information, and cultural context
      </Typography>
      
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
        gap: 3 
      }}>
        {allSongThemes.map((song) => (
          <Card key={song.id} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" gutterBottom>
                {song.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {song.artist} • {song.year}
              </Typography>
              
              {song.releaseInfo && (
                <>
                  <Typography variant="subtitle2" sx={{ mt: 2, mb: 1, fontWeight: 'bold', color: 'primary.main' }}>
                    Release Information:
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontStyle: 'italic' }}>
                    {song.releaseInfo}
                  </Typography>
                </>
              )}
              
              {song.meaning && (
                <>
                  <Typography variant="subtitle2" sx={{ mt: 2, mb: 1, fontWeight: 'bold' }}>
                    Song Meaning:
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {song.meaning}
                  </Typography>
                </>
              )}
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                Themes:
              </Typography>
              <Box sx={{ mb: 2 }}>
                {song.themes.map((theme) => (
                  <Chip 
                    key={theme} 
                    label={theme} 
                    size="small" 
                    sx={{ mr: 0.5, mb: 0.5 }}
                    variant="outlined"
                  />
                ))}
              </Box>

              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                Key Vocabulary:
              </Typography>
              <Box sx={{ mb: 2 }}>
                {song.vocabulary.map((word) => (
                  <Chip 
                    key={word} 
                    label={word} 
                    size="small" 
                    sx={{ mr: 0.5, mb: 0.5 }}
                    color="primary"
                  />
                ))}
              </Box>

              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                Learning Benefits:
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {song.learningBenefits.slice(0, 3).join(', ')}
                {song.learningBenefits.length > 3 && '...'}
              </Typography>

              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                Cultural Context:
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                {song.culturalContext}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}; 