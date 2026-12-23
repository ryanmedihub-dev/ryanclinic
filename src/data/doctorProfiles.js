// Doctor showcase panels for the homepage "Meet Your Hair Restoration Doctors" section.
// Uses existing repository clinical team photographs as temporary visual assets
// pending written national ryanclinic.com rights confirmation and verified
// individual clinician biographies, degrees, and medical registration numbers.

export const DOCTOR_PROFILES = [
  {
    id: "clinical-lead-1",
    isPlaceholder: true,
    portrait: "/images/clinic/team-gallery.jpg",
    portraitAlt: "Ryan Clinic hair restoration medical team",
    name: "Hair Restoration Clinical Team",
    qualifications: "Individual clinician qualifications confirmed at consultation",
    registration: "Medical registration details verified prior to treatment",
    expertise: "Scalp assessment, donor evaluation, and individual hairline planning",
    responsibilities:
      "Confirm who performs assessment, extraction, channel preparation, and implantation",
  },
  {
    id: "clinical-lead-2",
    isPlaceholder: true,
    portrait: "/images/clinic/turkey-2.jpeg",
    portraitAlt: "Clinician performing follicular unit hair restoration procedure",
    name: "Surgical Procedure Specialists",
    qualifications: "Surgical training and credentials available on request",
    registration: "Treating clinician registration shared during consultation",
    expertise: "FUE and Sapphire FUE follicular harvesting and graft placement",
    responsibilities:
      "Direct surgical planning, graft handling, and angle-aligned placement",
  },
  {
    id: "clinical-lead-3",
    isPlaceholder: true,
    portrait: "/images/clinic/service-1.jpg",
    portraitAlt: "Ryan Clinic consultation and patient care specialists",
    name: "Patient Care & Follow-Up Team",
    qualifications: "Clinical support roles explained before booking",
    registration: "Supervised by the treating registered clinician",
    expertise: "Pre-procedure preparation, written aftercare, and recovery check-ins",
    responsibilities:
      "Post-procedure washing guidance, healing review, and follow-up coordination",
  },
];

export const DOCTOR_FIELD_LABELS = [
  ["qualifications", "Qualifications"],
  ["registration", "Medical registration"],
  ["specialization", "Specialization"],
  ["experience", "Clinical experience"],
  ["branch", "Clinic branch"],
  ["expertise", "Clinical focus"],
  ["responsibilities", "Role in your procedure"],
];
