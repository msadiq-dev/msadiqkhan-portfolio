export interface EducationItem {
  qualification: string;
  period: string;
  batch?: string;
  thesis?: string;
}

export const education: EducationItem[] = [
  {
    qualification: "BS Computer Science, University of Peshawar",
    period: "11/09/2022 to 11/11/2026",
    batch: "Batch 2025",
    thesis:
      "Citizens Complaint Portal: A Web-Based Smart Complaint Management System for Municipal Services",
  },
  {
    qualification: "F.Sc, The City College of Science and Arts",
    period: "08/09/2020 to 25/06/2022",
  },
];
