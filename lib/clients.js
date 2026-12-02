/* Single source of truth for client logos. Used by the "Trusted By Leading
   Organizations" marquee (home, About, product pages) and the Clients page grid.
   Logos come from ETPL_25-26_Clients_Updated_1.2.pptx.

   `scale` nudges optical weight for logos that read too heavy (solid colour
   blocks) or too light (thin wordmarks) at the marquee's computed size. */

import logoAccurub from "@/app/images/clients/logo-accurub.webp";
import logoApolloTyres from "@/app/images/clients/logo-apollo-tyres.webp";
import logoAshokLeyland from "@/app/images/clients/logo-ashok-leyland.webp";
import logoAveryDennison from "@/app/images/clients/logo-avery-dennison.webp";
import logoBajajElectricals from "@/app/images/clients/logo-bajaj-electricals.webp";
import logoBasf from "@/app/images/clients/logo-basf.webp";
import logoBdrPharmaceuticals from "@/app/images/clients/logo-bdr-pharmaceuticals.webp";
import logoBharatSeats from "@/app/images/clients/logo-bharat-seats.webp";
import logoBmm from "@/app/images/clients/logo-bmm.webp";
import logoCapgemini from "@/app/images/clients/logo-capgemini.webp";
import logoCarraro from "@/app/images/clients/logo-carraro.webp";
import logoCastrol from "@/app/images/clients/logo-castrol.webp";
import logoCorteva from "@/app/images/clients/logo-corteva.webp";
import logoCummins from "@/app/images/clients/logo-cummins.webp";
import logoDow from "@/app/images/clients/logo-dow.webp";
import logoEkaMobility from "@/app/images/clients/logo-eka-mobility.webp";
import logoEternis from "@/app/images/clients/logo-eternis.webp";
import logoEvonith from "@/app/images/clients/logo-evonith.webp";
import logoFinolex from "@/app/images/clients/logo-finolex.webp";
import logoGarwareHiTechFilms from "@/app/images/clients/logo-garware-hi-tech-films.webp";
import logoGknSinterMetals from "@/app/images/clients/logo-gkn-sinter-metals.webp";
import logoGrupoAntolin from "@/app/images/clients/logo-grupo-antolin.webp";
import logoIdemia from "@/app/images/clients/logo-idemia.webp";
import logoIfbAutomotive from "@/app/images/clients/logo-ifb-automotive.webp";
import logoIfbRefrigeration from "@/app/images/clients/logo-ifb-refrigeration.webp";
import logoJcb from "@/app/images/clients/logo-jcb.webp";
import logoJkCement from "@/app/images/clients/logo-jk-cement.webp";
import logoKansaiNerolac from "@/app/images/clients/logo-kansai-nerolac.webp";
import logoKirloskar from "@/app/images/clients/logo-kirloskar.webp";
import logoKores from "@/app/images/clients/logo-kores.webp";
import logoMahindra from "@/app/images/clients/logo-mahindra.webp";
import logoMahindraElectric from "@/app/images/clients/logo-mahindra-electric.webp";
import logoMahindraLogistics from "@/app/images/clients/logo-mahindra-logistics.webp";
import logoMarutiSuzuki from "@/app/images/clients/logo-maruti-suzuki.webp";
import logoMeccalte from "@/app/images/clients/logo-meccalte.webp";
import logoMedanta from "@/app/images/clients/logo-medanta.webp";
import logoMercedesBenz from "@/app/images/clients/logo-mercedes-benz.webp";
import logoMylan from "@/app/images/clients/logo-mylan.webp";
import logoNayaraEnergy from "@/app/images/clients/logo-nayara-energy.webp";
import logoOpmobility from "@/app/images/clients/logo-opmobility.webp";
import logoPhoenixMecano from "@/app/images/clients/logo-phoenix-mecano.webp";
import logoPoojaCasting from "@/app/images/clients/logo-pooja-casting.webp";
import logoPremierEnergies from "@/app/images/clients/logo-premier-energies.webp";
import logoRashmiGroup from "@/app/images/clients/logo-rashmi-group.webp";
import logoRatnamaniFinow from "@/app/images/clients/logo-ratnamani-finow.webp";
import logoReliable from "@/app/images/clients/logo-reliable.webp";
import logoRelianceFoundation from "@/app/images/clients/logo-reliance-foundation.webp";
import logoSany from "@/app/images/clients/logo-sany.webp";
import logoSaudiGermanHospital from "@/app/images/clients/logo-saudi-german-hospital.webp";
import logoSchindler from "@/app/images/clients/logo-schindler.webp";
import logoShyamMetalics from "@/app/images/clients/logo-shyam-metalics.webp";
import logoSiloxIndia from "@/app/images/clients/logo-silox-india.webp";
import logoSkipper from "@/app/images/clients/logo-skipper.webp";
import logoStanleyBlackDecker from "@/app/images/clients/logo-stanley-black-decker.webp";
import logoSteelStripsWheels from "@/app/images/clients/logo-steel-strips-wheels.webp";
import logoStrides from "@/app/images/clients/logo-strides.webp";
import logoTataAutocomp from "@/app/images/clients/logo-tata-autocomp.webp";
import logoTauralIndia from "@/app/images/clients/logo-taural-india.webp";
import logoToyota from "@/app/images/clients/logo-toyota.webp";
import logoTvsMotor from "@/app/images/clients/logo-tvs-motor.webp";
import logoValuelabs from "@/app/images/clients/logo-valuelabs.webp";
import logoVarroc from "@/app/images/clients/logo-varroc.webp";
import logoVishay from "@/app/images/clients/logo-vishay.webp";
import logoVisteon from "@/app/images/clients/logo-visteon.webp";
import logoYashaswi from "@/app/images/clients/logo-yashaswi.webp";
import logoYazaki from "@/app/images/clients/logo-yazaki.webp";
import logoZf from "@/app/images/clients/logo-zf.webp";

// Ordered so well-known brands are spread evenly across both marquee rows.
export const CLIENTS = [
  { name: "Mercedes-Benz", logo: logoMercedesBenz, category: "Luxury Automotive", segment: "Automotive", scale: 1.15 },
  { name: "Toyota", logo: logoToyota, category: "Passenger Vehicles", segment: "Automotive" },
  { name: "Maruti Suzuki", logo: logoMarutiSuzuki, category: "Passenger Vehicles", segment: "Automotive" },
  { name: "Mahindra", logo: logoMahindra, category: "Automotive & Farm Equipment", segment: "Automotive" },
  { name: "Mahindra Electric", logo: logoMahindraElectric, category: "Electric Vehicles", segment: "Automotive" },
  { name: "TVS Motor", logo: logoTvsMotor, category: "Two & Three Wheelers", segment: "Automotive" },
  { name: "Ashok Leyland", logo: logoAshokLeyland, category: "Commercial Vehicles", segment: "Automotive" },
  { name: "JCB", logo: logoJcb, category: "Construction Equipment", segment: "Heavy Engineering", scale: 0.85 },
  { name: "Cummins", logo: logoCummins, category: "Engines & Power Systems", segment: "Heavy Engineering" },
  { name: "ZF Group", logo: logoZf, category: "Mobility Technology", segment: "Automotive" },
  { name: "Tata AutoComp", logo: logoTataAutocomp, category: "Automotive Components", segment: "Automotive", scale: 1.1 },
  { name: "Varroc Excellence", logo: logoVarroc, category: "Automotive Components", segment: "Automotive" },
  { name: "Visteon", logo: logoVisteon, category: "Automotive Electronics", segment: "Automotive" },
  { name: "Yazaki", logo: logoYazaki, category: "Automotive Wiring Systems", segment: "Automotive" },
  { name: "Grupo Antolin", logo: logoGrupoAntolin, category: "Automotive Interiors", segment: "Automotive" },
  { name: "OPmobility", logo: logoOpmobility, category: "Mobility Solutions", segment: "Automotive" },
  { name: "Bharat Seats", logo: logoBharatSeats, category: "Automotive Seating", segment: "Automotive" },
  { name: "Steel Strips Wheels", logo: logoSteelStripsWheels, category: "Automotive Wheels", segment: "Automotive" },
  { name: "Apollo Tyres", logo: logoApolloTyres, category: "Tyre Manufacturing", segment: "Automotive" },
  { name: "EKA Mobility", logo: logoEkaMobility, category: "Electric Vehicles", segment: "Automotive", scale: 0.85 },
  { name: "Carraro", logo: logoCarraro, category: "Drivelines & Transmissions", segment: "Heavy Engineering" },
  { name: "Sany", logo: logoSany, category: "Heavy Machinery", segment: "Heavy Engineering" },
  { name: "Kirloskar", logo: logoKirloskar, category: "Engineering & Castings", segment: "Heavy Engineering", scale: 0.85 },
  { name: "Shyam Metalics", logo: logoShyamMetalics, category: "Metals & Steel", segment: "Heavy Engineering", scale: 0.85 },
  { name: "Rashmi Group", logo: logoRashmiGroup, category: "Steel & DI Pipes", segment: "Heavy Engineering" },
  { name: "Ratnamani Finow", logo: logoRatnamaniFinow, category: "Spooling Solutions", segment: "Heavy Engineering" },
  { name: "Skipper Limited", logo: logoSkipper, category: "Power Transmission Structures", segment: "Heavy Engineering" },
  { name: "GKN Sinter Metals", logo: logoGknSinterMetals, category: "Powder Metal Components", segment: "Heavy Engineering" },
  { name: "Pooja Casting", logo: logoPoojaCasting, category: "Metal Castings", segment: "Heavy Engineering" },
  { name: "Taural India", logo: logoTauralIndia, category: "Castings", segment: "Heavy Engineering" },
  { name: "Mecc Alte", logo: logoMeccalte, category: "Alternators & Power Generation", segment: "Heavy Engineering", scale: 0.9 },
  { name: "Phoenix Mecano", logo: logoPhoenixMecano, category: "Industrial Components", segment: "Manufacturing" },
  { name: "Schindler", logo: logoSchindler, category: "Elevators & Escalators", segment: "Manufacturing" },
  { name: "Stanley Black & Decker", logo: logoStanleyBlackDecker, category: "Tools & Industrial", segment: "Manufacturing", scale: 0.85 },
  { name: "Avery Dennison", logo: logoAveryDennison, category: "Labelling & Materials", segment: "Manufacturing" },
  { name: "Bajaj Electricals", logo: logoBajajElectricals, category: "Consumer Electricals & Lighting", segment: "Manufacturing" },
  { name: "Finolex", logo: logoFinolex, category: "Pipes & Cables", segment: "Manufacturing", scale: 0.85 },
  { name: "JK Cement", logo: logoJkCement, category: "Cement & Building Materials", segment: "Manufacturing" },
  { name: "IFB Refrigeration", logo: logoIfbRefrigeration, category: "Refrigeration", segment: "Manufacturing" },
  { name: "IFB Automotive", logo: logoIfbAutomotive, category: "Automotive Components", segment: "Automotive" },
  { name: "Garware Hi-Tech Films", logo: logoGarwareHiTechFilms, category: "Polyester Films", segment: "Manufacturing" },
  { name: "Reliable Autotech", logo: logoReliable, category: "Automotive Components", segment: "Automotive" },
  { name: "BMM", logo: logoBmm, category: "Steel & Mining", segment: "Heavy Engineering" },
  { name: "Evonith", logo: logoEvonith, category: "Steel Manufacturing", segment: "Heavy Engineering" },
  { name: "BASF", logo: logoBasf, category: "Chemicals", segment: "Chemical & Energy", scale: 0.85 },
  { name: "Castrol", logo: logoCastrol, category: "Industrial Lubricants", segment: "Chemical & Energy" },
  { name: "Nayara Energy", logo: logoNayaraEnergy, category: "Energy & Petrochemicals", segment: "Chemical & Energy" },
  { name: "Dow Chemical", logo: logoDow, category: "Chemicals & Materials", segment: "Chemical & Energy" },
  { name: "Kansai Nerolac", logo: logoKansaiNerolac, category: "Paints & Coatings", segment: "Chemical & Energy" },
  { name: "Premier Energies", logo: logoPremierEnergies, category: "Solar Energy", segment: "Chemical & Energy" },
  { name: "Silox India", logo: logoSiloxIndia, category: "Speciality Chemicals", segment: "Chemical & Energy" },
  { name: "Corteva Agriscience", logo: logoCorteva, category: "Agriscience", segment: "Chemical & Energy" },
  { name: "Eternis", logo: logoEternis, category: "Speciality Chemicals", segment: "Chemical & Energy" },
  { name: "Accurub", logo: logoAccurub, category: "Rubber Products", segment: "Manufacturing" },
  { name: "Kores", logo: logoKores, category: "Stationery & Office Products", segment: "Manufacturing" },
  { name: "Capgemini", logo: logoCapgemini, category: "IT & Consulting", segment: "Technology & Services" },
  { name: "ValueLabs", logo: logoValuelabs, category: "IT Services", segment: "Technology & Services" },
  { name: "IDEMIA", logo: logoIdemia, category: "Identity Technology", segment: "Technology & Services" },
  { name: "Vishay", logo: logoVishay, category: "Semiconductors & Components", segment: "Technology & Services" },
  { name: "Mahindra Logistics", logo: logoMahindraLogistics, category: "Logistics & Supply Chain", segment: "Technology & Services" },
  { name: "Reliance Foundation", logo: logoRelianceFoundation, category: "Foundation & Social Impact", segment: "Technology & Services" },
  { name: "Yashaswi", logo: logoYashaswi, category: "Staffing & Workforce Services", segment: "Technology & Services" },
  { name: "Medanta", logo: logoMedanta, category: "Hospitals & Healthcare", segment: "Pharma & Healthcare", scale: 0.85 },
  { name: "Saudi German Hospital", logo: logoSaudiGermanHospital, category: "Hospitals & Healthcare", segment: "Pharma & Healthcare" },
  { name: "Mylan", logo: logoMylan, category: "Pharmaceuticals", segment: "Pharma & Healthcare" },
  { name: "Strides", logo: logoStrides, category: "Pharmaceuticals", segment: "Pharma & Healthcare" },
  { name: "BDR Pharmaceuticals", logo: logoBdrPharmaceuticals, category: "Pharmaceuticals", segment: "Pharma & Healthcare" },
];

/* Size a logo by aspect ratio so wide wordmarks and square marks carry
   similar visual weight inside a maxWidth × maxHeight slot: square logos get
   the full height, wider ones trade height for width, capped so long
   wordmarks don't overflow. Logo files must be tightly cropped. */
export function fitLogo(logo, { maxWidth, maxHeight, scale = 1 }) {
  const ratio = logo.width / logo.height;
  let height = Math.min(maxHeight, maxHeight * ratio ** -0.4) * scale;
  let width = height * ratio;
  if (width > maxWidth) {
    width = maxWidth;
    height = width / ratio;
  }
  return { width: Math.round(width), height: Math.round(height) };
}

export function logoDisplaySize({ logo, scale }) {
  return fitLogo(logo, { maxWidth: 124, maxHeight: 46, scale });
}
