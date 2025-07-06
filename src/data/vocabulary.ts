import vocabulary80Millionen, { title80Millionen } from './vocabulary/80-millionen';
import vocabularyDasGroesste, { titleDasGroesste } from './vocabulary/das-groesste';
import vocabularyApplausApplaus, { titleApplausApplaus } from './vocabulary/applaus-applaus';
import vocabularyAlohaHejaHe, { titleAlohaHejaHe } from './vocabulary/aloha-heja-he';
import vocabularyDasIstDeinLeben, { titleDasIstDeinLeben } from './vocabulary/das-ist-dein-leben';
import vocabularyDenkmal, { titleDenkmal } from './vocabulary/denkmal';
import vocabularyDiePerfekteWelle, { titleDiePerfekteWelle } from './vocabulary/die-perfekte-welle';
import vocabularyEchtJunimond, { titleEchtJunimond } from './vocabulary/echt-junimond';
import vocabularyEchtWeinstDu, { titleEchtWeinstDu } from './vocabulary/echt-weinst-du';
import vocabularyEsIstVorbei, { titleEsIstVorbei } from './vocabulary/es-ist-vorbei';
import vocabularyGlasperlenspielGeilesLeben, { titleGlasperlenspielGeilesLeben } from './vocabulary/glasperlenspiel-geiles-leben';
import vocabularyIchKenneNichts, { titleIchKenneNichts } from './vocabulary/ich-kenne-nichts';
import vocabularyIrgendwieIrgendwoIrgendwann, { titleIrgendwieIrgendwoIrgendwann } from './vocabulary/irgendwie-irgendwo-irgendwann';
import vocabularyTerraTitanic, { titleTerraTitanic } from './vocabulary/terra-titanic';
import vocabularyWirSindHeldenNurEinWort, { titleWirSindHeldenNurEinWort } from './vocabulary/wir-sind-helden-nur-ein-wort';
import vocabularySteinwolkeKatharine, { titleSteinwolkeKatharine } from './vocabulary/steinwolke-katharine';
import vocabularyMuenchenerFreiheitOhneDich, { titleMuenchenerFreiheitOhneDich } from './vocabulary/muenchener-freiheit-ohne-dich';
import vocabularyMajorTom, { titleMajorTom } from './vocabulary/major-tom';
import vocabularyJunge, { titleJunge } from './vocabulary/junge';
import vocabularyKeineLiebe, { titleKeineLiebe } from './vocabulary/keine-liebe';
import vocabularyLeuchtturm, { titleLeuchtturm } from './vocabulary/leuchtturm';

export interface VocabularyPair {
  german: string;
  english: string;
}

export interface SongVocabulary {
  title: string;
  vocabulary: VocabularyPair[];
}

// Loader for all vocabulary pairs from vocabulary/{song}.ts files
export function loadAllVocabularies(): SongVocabulary[] {
  return [
    { title: title80Millionen, vocabulary: vocabulary80Millionen },
    { title: titleDasGroesste, vocabulary: vocabularyDasGroesste },
    { title: titleApplausApplaus, vocabulary: vocabularyApplausApplaus },
    { title: titleAlohaHejaHe, vocabulary: vocabularyAlohaHejaHe },
    { title: titleDasIstDeinLeben, vocabulary: vocabularyDasIstDeinLeben },
    { title: titleDenkmal, vocabulary: vocabularyDenkmal },
    { title: titleDiePerfekteWelle, vocabulary: vocabularyDiePerfekteWelle },
    { title: titleEchtJunimond, vocabulary: vocabularyEchtJunimond },
    { title: titleEchtWeinstDu, vocabulary: vocabularyEchtWeinstDu },
    { title: titleEsIstVorbei, vocabulary: vocabularyEsIstVorbei },
    { title: titleGlasperlenspielGeilesLeben, vocabulary: vocabularyGlasperlenspielGeilesLeben },
    { title: titleIchKenneNichts, vocabulary: vocabularyIchKenneNichts },
    { title: titleIrgendwieIrgendwoIrgendwann, vocabulary: vocabularyIrgendwieIrgendwoIrgendwann },
    { title: titleTerraTitanic, vocabulary: vocabularyTerraTitanic },
    { title: titleWirSindHeldenNurEinWort, vocabulary: vocabularyWirSindHeldenNurEinWort },
    { title: titleSteinwolkeKatharine, vocabulary: vocabularySteinwolkeKatharine },
    { title: titleMuenchenerFreiheitOhneDich, vocabulary: vocabularyMuenchenerFreiheitOhneDich },
    { title: titleMajorTom, vocabulary: vocabularyMajorTom },
    { title: titleJunge, vocabulary: vocabularyJunge },
    { title: titleKeineLiebe, vocabulary: vocabularyKeineLiebe },
    { title: titleLeuchtturm, vocabulary: vocabularyLeuchtturm },
    // Add more per-song vocabularies here
  ];
} 