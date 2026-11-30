// Milestones of the Dravidian movement shown on the About page.
// Widely documented public history only. `portrait` matches a Portrait.nameEn
// (supplied photographs) so the timeline uses the same authentic images.

export type Milestone = {
  year: string;
  titleEn: string;
  titleTa: string;
  textEn: string;
  textTa: string;
  portrait?: string;
};

export const MILESTONES: Milestone[] = [
  {
    year: "1925",
    titleEn: "The Self-Respect Movement",
    titleTa: "சுயமரியாதை இயக்கம்",
    textEn: "Thanthai Periyar launches the Self-Respect Movement, calling for dignity, rationalism and equality for all.",
    textTa: "மனித மாண்பு, பகுத்தறிவு, அனைவருக்கும் சமத்துவம் ஆகியவற்றை முன்வைத்து தந்தை பெரியார் சுயமரியாதை இயக்கத்தைத் தொடங்குகிறார்.",
    portrait: "Thanthai Periyar",
  },
  {
    year: "1949",
    titleEn: "The Kazhagam is founded",
    titleTa: "கழகம் உதயம்",
    textEn: "On 17 September 1949, Arignar Anna founds the Dravida Munnetra Kazhagam in Chennai.",
    textTa: "1949 செப்டம்பர் 17 அன்று சென்னையில் பேரறிஞர் அண்ணா திராவிட முன்னேற்றக் கழகத்தைத் தொடங்குகிறார்.",
    portrait: "Arignar Anna",
  },
  {
    year: "1967",
    titleEn: "A government of the people",
    titleTa: "மக்களின் அரசு",
    textEn: "The DMK wins the Assembly election and Arignar Anna becomes Chief Minister.",
    textTa: "சட்டமன்றத் தேர்தலில் கழகம் வெற்றி பெற, பேரறிஞர் அண்ணா முதலமைச்சர் ஆகிறார்.",
  },
  {
    year: "1969",
    titleEn: "Kalaignar leads the Kazhagam",
    titleTa: "கலைஞர் தலைமை",
    textEn: "Kalaignar M. Karunanidhi becomes President of the DMK, a role he holds for nearly five decades.",
    textTa: "கலைஞர் மு. கருணாநிதி கழகத் தலைவர் ஆகிறார்; ஏறத்தாழ ஐம்பது ஆண்டுகள் அப்பொறுப்பை வகிக்கிறார்.",
    portrait: "Kalaignar M. Karunanidhi",
  },
  {
    year: "2018",
    titleEn: "A new chapter",
    titleTa: "புதிய அத்தியாயம்",
    textEn: "M. K. Stalin is elected President of the Dravida Munnetra Kazhagam.",
    textTa: "மு. க. ஸ்டாலின் திராவிட முன்னேற்றக் கழகத்தின் தலைவராகத் தேர்ந்தெடுக்கப்படுகிறார்.",
    portrait: "M. K. Stalin",
  },
];
