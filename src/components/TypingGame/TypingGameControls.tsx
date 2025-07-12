import { Box, Button, IconButton } from '@mui/material';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';

interface TypingGameControlsProps {
  hasAnswered: boolean;
  isCorrect: boolean;
  muted: boolean;
  setMuted: (muted: boolean) => void;
  onCheck: () => void;
  onNext: () => void;
  onShowAnswer: () => void;
  showAnswer: boolean;
  userInput: string;
}

export const TypingGameControls = ({
  hasAnswered,
  isCorrect,
  muted,
  setMuted,
  onCheck,
  onNext,
  onShowAnswer,
  showAnswer,
  userInput
}: TypingGameControlsProps) => {
  const handleMuteToggle = () => {
    const newMuted = !muted;
    setMuted(newMuted);
    localStorage.setItem('typinggame-mute', newMuted.toString());
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 2 }}>
      <Button
        variant="contained"
        onClick={onCheck}
        disabled={!userInput.trim() || (hasAnswered && isCorrect)}
        sx={{ minWidth: 100 }}
      >
        Check
      </Button>

      {hasAnswered && !isCorrect && (
        <Button
          variant="outlined"
          onClick={onShowAnswer}
          sx={{ minWidth: 100 }}
        >
          {showAnswer ? 'Hide' : 'Show'} Answer
        </Button>
      )}

      {hasAnswered && isCorrect && (
        <Button
          variant="contained"
          onClick={onNext}
          sx={{ minWidth: 100 }}
        >
          Next
        </Button>
      )}

      <IconButton onClick={handleMuteToggle} color="primary">
        {muted ? <VolumeOffIcon /> : <VolumeUpIcon />}
      </IconButton>
    </Box>
  );
}; 