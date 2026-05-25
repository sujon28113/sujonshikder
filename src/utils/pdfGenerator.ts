import { jsPDF } from "jspdf";

export function generateResumePDF() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  // Setup styles
  const primaryColor = [26, 43, 76]; // #1a2b4c (Navy Accent)
  const secondaryColor = [30, 41, 59]; // #1e293b
  const accentColor = [197, 160, 89]; // #c5a059 (Gold Accent Line)
  const bodyColor = [51, 65, 85]; // #334155
  const greyColor = [100, 116, 139]; // #64748b

  let y = 18;

  // PAGE 1: HEADER
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text("MD. SUJON SHIKDER", 105, y, { align: "center" });
  
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(greyColor[0], greyColor[1], greyColor[2]);
  doc.text("01345502209 | sujonshikder736@gmail.com | 865/E, Badda, Dhaka | linkedin.com/in/sujon-shikder-accounting/", 105, y, { align: "center" });

  y += 4;
  // Thick horizontal divider line (2pt / 0.6mm)
  doc.setLineWidth(0.6);
  doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.line(15, y, 195, y);

  y += 10;

  // Helper to draw section header
  const drawSectionHeader = (title: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(title, 15, y);
    y += 2.5;
    
    // Accent underline
    doc.setLineWidth(0.2);
    doc.setDrawColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.line(15, y, 195, y);
    y += 6;
  };

  // 1. EDUCATION
  drawSectionHeader("EDUCATION");

  // Items
  const drawEduItem = (inst: string, degree: string, timeline: string, bullets: string[]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.text(inst, 15, y);

    // Right aligned timeline
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(timeline, 195, y, { align: "right" });

    y += 4.5;
    doc.setFont("helvetica", "oblique");
    doc.setFontSize(9.5);
    doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
    doc.text(degree, 15, y);

    y += 4.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
    
    bullets.forEach((bullet) => {
      // Draw bullet character
      doc.text(String.fromCharCode(149), 18, y);
      
      // Wrapped text support
      const splitText = doc.splitTextToSize(bullet, 170);
      doc.text(splitText, 22, y);
      y += (splitText.length * 4.2);
    });
    y += 2.5;
  };

  drawEduItem(
    "University of Dhaka",
    "Bachelor of Business Administration (BBA) in Accounting",
    "Expected 2026",
    [
      "Current CGPA: 3.65/4.00 (Final Semester)",
      "Relevant Coursework: Corporate Tax, Financial Accounting, Cost Accounting, Auditing, and Management Accounting."
    ]
  );
  
  y += 2;
  drawEduItem(
    "The Institute of Chartered Accountants of Bangladesh (ICAB)",
    "CA Professional Level (Ongoing)",
    "Expected 2027",
    [
      "Successfully completed all Certificate Level courses"
    ]
  );

  y += 6;

  // 2. LEADERSHIP & EXTRACURRICULAR EXPERIENCE
  drawSectionHeader("LEADERSHIP & EXTRACURRICULAR EXPERIENCE");

  const drawExpItem = (org: string, role: string, timeline: string, bullets: string[]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.text(org, 15, y);

    // Right-aligned timeline
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(timeline, 195, y, { align: "right" });

    y += 4.5;
    doc.setFont("helvetica", "oblique");
    doc.setFontSize(9.5);
    doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
    doc.text(role, 15, y);

    y += 4.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);

    bullets.forEach((bullet) => {
      // Draw bullet character
      doc.text(String.fromCharCode(149), 18, y);
      
      const splitText = doc.splitTextToSize(bullet, 170);
      doc.text(splitText, 22, y);
      y += (splitText.length * 4.4);
    });
    y += 2.5;
  };

  drawExpItem(
    "University of Dhaka Accounting Forum (UDAF)",
    "Vice President - Promotion & Content Development Wing",
    "2025-Present",
    [
      "Organized academic and networking events while leading promotional campaigns across social media platforms to increase student engagement.",
      "Spearheaded organizational operations by coordinating between the faculty and student body to enhance academic engagement.",
      "Coordinated seminars and workshops involving faculty members, professionals, and students, improving participation in accounting-related activities."
    ]
  );

  y += 2.5;
  drawExpItem(
    "Accounting Bulletin / DU",
    "Managing Editor, Editorial",
    "2025",
    [
      "Led editorial coordination and publication of the departmental quarterly newsletter with cross-functional collaboration among students and faculty.",
      "Facilitated communication between faculty, students, and team members to ensure seamless execution of the newsletter."
    ]
  );

  y += 6;

  // 3. TECHNICAL SKILLS & CERTIFICATIONS
  drawSectionHeader("TECHNICAL SKILLS & CERTIFICATIONS");

  const drawSkillRow = (label: string, value: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    
    const labelText = label + " ";
    const textWidth = doc.getTextWidth(labelText);
    doc.text(labelText, 15, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
    const splitDesc = doc.splitTextToSize(value, 180 - textWidth);
    doc.text(splitDesc, 15 + textWidth, y);
    y += (splitDesc.length * 4.4) + 1.8;
  };

  drawSkillRow("Accounting Software:", "Tally ERP (Intermediate), Xero Cloud Accounting (Basic), Corporate Tax & VAT Compliance.");
  drawSkillRow("Data & Analytics:", "MS Excel (Intermediate: Dashboards, Slicers, Data Cleaning), Power BI (Basic), Python (Basic).");
  drawSkillRow("Professional Tools:", "Google Workspace, AI Tools for Productivity, Business Analytics.");

  // PAGE 2
  doc.addPage();
  y = 20;

  // Page 2 header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text("MD. SUJON SHIKDER", 15, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(greyColor[0], greyColor[1], greyColor[2]);
  doc.text("sujonshikder736@gmail.com | 01345502209", 195, y, { align: "right" });

  y += 3.5;
  doc.setLineWidth(0.4);
  doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.line(15, y, 195, y);
  
  y += 10;
  drawSectionHeader("SOFT SKILLS");

  const drawSoftSkillItem = (skill: string, desc: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    
    // Custom bullet with bold skill name
    doc.text(String.fromCharCode(149), 18, y);
    
    const labelText = " " + skill + ":  ";
    const labelWidth = doc.getTextWidth(labelText);
    doc.text(labelText, 21, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
    const splitDesc = doc.splitTextToSize(desc, 174 - labelWidth);
    doc.text(splitDesc, 21 + labelWidth, y);
    
    y += (splitDesc.length * 4.5) + 3.5;
  };

  drawSoftSkillItem(
    "Communication",
    "Proficient in professional correspondence and public speaking within academic forums."
  );
  drawSoftSkillItem(
    "Teamwork & Leadership",
    "Proven ability to lead student organizations and manage cross functional projects."
  );
  drawSoftSkillItem(
    "Work Ethic",
    "Highly disciplined with a focus on time management and meeting project deadlines."
  );

  // Save PDF
  doc.save("Sujon_Shikder_CV.pdf");
}
