export { default as eighty_millionen } from './80-millionen';
export { default as aloha_heja_he } from './aloha-heja-he';
export { default as applaus_applaus } from './applaus-applaus';
export { default as das_groesste } from './das-groesste';
export { default as das_ist_dein_leben } from './das-ist-dein-leben';
export { default as denkmal } from './denkmal';
export { default as die_perfekte_welle } from './die-perfekte-welle';
export { default as echt_junimond } from './echt-junimond';
export { default as echt_weinst_du } from './echt-weinst-du';
export { default as es_ist_vorbei } from './es-ist-vorbei';
export { default as glasperlenspiel_geiles_leben } from './glasperlenspiel-geiles-leben';
export { default as ich_kenne_nichts } from './ich-kenne-nichts';
export { default as irgendwie_irgendwo_irgendwann } from './irgendwie-irgendwo-irgendwann';
export { default as junge } from './junge';
export { default as keine_liebe } from './keine-liebe';
export { default as leuchtturm } from './leuchtturm';
export { default as major_tom } from './major-tom';
export { default as muenchener_freiheit_ohne_dich } from './muenchener-freiheit-ohne-dich';
export { default as steinwolke_katharine } from './steinwolke-katharine';
export { default as terra_titanic } from './terra-titanic';
export { default as wir_sind_helden_nur_ein_wort } from './wir-sind-helden-nur-ein-wort';

export interface VocabularyPair {
  german: string;
  english: string;
}

export interface SongVocabulary {
  title: string;
  vocabulary: VocabularyPair[];
}

// Import all per-song vocabularies and their titles
import vocabulary80Millionen, { title80Millionen } from './80-millionen';
import vocabularyDasGroesste, { titleDasGroesste } from './das-groesste';
import vocabularyApplausApplaus, { titleApplausApplaus } from './applaus-applaus';
import vocabularyAlohaHejaHe, { titleAlohaHejaHe } from './aloha-heja-he';
import vocabularyDasIstDeinLeben, { titleDasIstDeinLeben } from './das-ist-dein-leben';
import vocabularyDenkmal, { titleDenkmal } from './denkmal';
import vocabularyDiePerfekteWelle, { titleDiePerfekteWelle } from './die-perfekte-welle';
import vocabularyEchtJunimond, { titleEchtJunimond } from './echt-junimond';
import vocabularyEchtWeinstDu, { titleEchtWeinstDu } from './echt-weinst-du';
import vocabularyEsIstVorbei, { titleEsIstVorbei } from './es-ist-vorbei';
import vocabularyGlasperlenspielGeilesLeben, { titleGlasperlenspielGeilesLeben } from './glasperlenspiel-geiles-leben';
import vocabularyIchKenneNichts, { titleIchKenneNichts } from './ich-kenne-nichts';
import vocabularyIrgendwieIrgendwoIrgendwann, { titleIrgendwieIrgendwoIrgendwann } from './irgendwie-irgendwo-irgendwann';
import vocabularyTerraTitanic, { titleTerraTitanic } from './terra-titanic';
import vocabularyWirSindHeldenNurEinWort, { titleWirSindHeldenNurEinWort } from './wir-sind-helden-nur-ein-wort';
import vocabularySteinwolkeKatharine, { titleSteinwolkeKatharine } from './steinwolke-katharine';
import vocabularyMuenchenerFreiheitOhneDich, { titleMuenchenerFreiheitOhneDich } from './muenchener-freiheit-ohne-dich';
import vocabularyMajorTom, { titleMajorTom } from './major-tom';
import vocabularyJunge, { titleJunge } from './junge';
import vocabularyKeineLiebe, { titleKeineLiebe } from './keine-liebe';
import vocabularyLeuchtturm, { titleLeuchtturm } from './leuchtturm';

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
  ];
}
