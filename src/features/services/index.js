import gastroenterologyDiseases from './data/gastroenterology-diseases.json';
import liverRelatedDiseases from './data/liver-related-diseases.json';
import liverTransplantCounselling from './data/liver-transplant-counselling.json';
import gallbladderPancreasDiseases from './data/gallbladder-pancreas-diseases.json';
import gastrointestinalCancers from './data/gastrointestinal-cancers.json';
import upperGiEndoscopy from './data/upper-gi-endoscopy.json';
import colonoscopySigmoidoscopy from './data/colonoscopy-sigmoidoscopy.json';
import ercpStoneRemovalAndStenting from './data/ercp-stone-removal-and-stenting.json';
import endoUltrasound from './data/endo-ultrasound.json';
import asciticTapping from './data/ascitic-tapping.json';
import albuminInfusion from './data/albumin-infusion.json';
import vaccination from './data/vaccination.json';
import fibroscan from './data/fibroscan.json';
import laboratory from './data/laboratory.json';
import pharmacyServices from './data/pharmacy-services.json';
import liverAndPancreaticDiseasesDiet from './data/liver-and-pancreatic-diseases-diet.json';
import commonGastroIlnessDet from './data/common-gastro-ilness-det.json';
import ourServices from './data/our-services.json';
import consultation from './data/consultation.json';
import endoscopicProcedures from './data/endoscopic-procedures.json';
import dayCareGiProcedures from './data/day-care-gi-procedures.json';
import nutritionalCounselling from './data/nutritional-counselling.json';

// URL slug -> page title and content
export const SERVICES = {
  'gastroenterology-diseases': { kind: 'detail', name: 'Gastroenterology diseases', data: gastroenterologyDiseases },
  'liver-related-diseases': { kind: 'detail', name: 'Liver related diseases', data: liverRelatedDiseases },
  'liver-transplant-counselling': { kind: 'detail', name: 'Liver transplant counselling', data: liverTransplantCounselling },
  'gallbladder-pancreas-diseases': { kind: 'detail', name: 'Gallbladder & Pancreas Diseases', data: gallbladderPancreasDiseases },
  'gastrointestinal-cancers': { kind: 'detail', name: 'Gastrointestinal cancers', data: gastrointestinalCancers },
  'upper-gi-endoscopy': { kind: 'detail', name: 'Upper GI endoscopy', data: upperGiEndoscopy },
  'colonoscopy-sigmoidoscopy': { kind: 'detail', name: 'Colonoscopy/ Sigmoidoscopy', data: colonoscopySigmoidoscopy },
  'ercp-stone-removal-and-stenting': { kind: 'detail', name: 'ERCP stone removal and stenting', data: ercpStoneRemovalAndStenting },
  'endo-ultrasound': { kind: 'detail', name: 'Endo ultrasound', data: endoUltrasound },
  'ascitic-tapping': { kind: 'detail', name: 'Ascitic Tapping', data: asciticTapping },
  'albumin-infusion': { kind: 'detail', name: 'Albumin Infusion', data: albuminInfusion },
  'vaccination': { kind: 'detail', name: 'Vaccination', data: vaccination },
  'fibroscan': { kind: 'detail', name: 'Fibroscan', data: fibroscan },
  'laboratory': { kind: 'detail', name: 'Laboratory', data: laboratory },
  'pharmacy-services': { kind: 'detail', name: 'Pharmacy Services', data: pharmacyServices },
  'liver-and-pancreatic-diseases-diet': { kind: 'detail', name: 'Liver and pancreatic diseases diet', data: liverAndPancreaticDiseasesDiet },
  'common-gastro-ilness-det': { kind: 'detail', name: 'Common Gastro illness diet', data: commonGastroIlnessDet },
  'our-services': { kind: 'overview', name: 'Our Services', data: ourServices },
  'consultation': { kind: 'overview', name: 'Consultation', data: consultation },
  'endoscopic-procedures': { kind: 'overview', name: 'Endoscopic Procedures', data: endoscopicProcedures },
  'day-care-gi-procedures': { kind: 'overview', name: 'Day care GI procedures', data: dayCareGiProcedures },
  'nutritional-counselling': { kind: 'overview', name: 'Nutritional counselling', data: nutritionalCounselling },
};
