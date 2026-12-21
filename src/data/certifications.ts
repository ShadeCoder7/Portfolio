export interface Certification {
  /** Nombre oficial del curso, tal y como aparece en el certificado */
  name: string;
  issuer: string;
  year: number;
  hours?: number;
}

// En el orden en que aparecen en el CV
export const certifications: Certification[] = [
  { name: 'Formación Avanzada Backend: Python, Flask y Django', issuer: 'BeJob & IBM SkillsBuild', year: 2025, hours: 70 },
  { name: 'Auditoría de Seguridad Informática', issuer: 'Infoca Formación', year: 2025, hours: 60 },
  { name: 'Universidad Python: de Cero a Experto', issuer: 'Udemy', year: 2025, hours: 30 },
  { name: 'Testing y Debugging de Software', issuer: 'Udemy', year: 2025, hours: 24 },
  { name: 'Desarrollo Web Backend con Python y Django', issuer: 'Udemy', year: 2025, hours: 12.5 },
  { name: 'Fundamentos de Git y GitHub', issuer: 'IBM SkillsBuild', year: 2025 },
  { name: 'Fundamentos de Desarrollo Web', issuer: 'IBM SkillsBuild', year: 2025 },
  { name: 'Inteligencia Artificial y Proyecto Final', issuer: 'SkillUp Online & IBM SkillsBuild', year: 2025 },
  { name: 'Gestión de Proyectos con Metodologías Ágiles y Enfoques Lean', issuer: 'Fundación Telefónica', year: 2024, hours: 40 },
  { name: 'Programación con JavaScript', issuer: 'Fundación Telefónica', year: 2024, hours: 40 },
  { name: 'Nivel 3: Frontend', issuer: 'FUNDAE', year: 2024, hours: 33 },
  { name: 'Diseño Web con HTML5 + CSS', issuer: 'Fundación Telefónica', year: 2024, hours: 30 },
  { name: 'Artificial Intelligence Fundamentals', issuer: 'IBM SkillsBuild', year: 2024 },
];
