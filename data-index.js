// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  job: { n: "Jobs and professions", count: 751, min: 15, person: 0, f: ["Field", "Industry", "Uses"] },
  major: { n: "What to study", count: 313, min: 12, person: 0, f: ["Part of"] },
  degree: { n: "Degrees and qualifications", count: 72, min: 8, person: 0, f: ["Awarded by"] },
  union: { n: "Trade unions", count: 45, min: 10, person: 0, f: ["Founded by", "Headquarters"] }
};
