// Editable site copy. Phases 5 and 6 are intentionally labelled research / theory only.
export const principle = 'Repeatability becomes the product.';

export const phases = [
  { n: 1, title: 'Stencil 3D', status: 'Building', icon: 'Layers', color: '#00B8E6',
    text: 'A flat design becomes matter. The stencil is the first step that turns geometry into a physical, repeatable object.' },
  { n: 2, title: 'Wireless', status: 'Building', icon: 'Wifi', color: '#2B6BFF',
    text: 'Connectivity turns a printer into a system - send, monitor and repeat jobs without touching a cable.' },
  { n: 3, title: 'Slicer', status: 'Building', icon: 'Memory', color: '#5B4BFF',
    text: 'The slicer grows into a fabrication compiler that turns intent into precise, reproducible machine instructions.' },
  { n: 4, title: 'Non-living', status: 'Planned', icon: 'Handyman', color: '#8A3DFF',
    text: 'From shape to working object - functional parts that are tested, documented and made the same way every time.' },
  { n: 5, title: 'Living', status: 'Research only', icon: 'Science', color: '#B93DF2',
    text: 'Living tissue is a different problem. This phase is long-term research and not a product or service today.' },
  { n: 6, title: 'Tipler Sphere', status: 'Theory only', icon: 'Public', color: '#E02BFF',
    text: 'A theoretical horizon that guides our thinking. It is a thought experiment, not something we offer.' },
];

export const services = [
  { title: 'Rapid prototyping', icon: 'Speed', text: 'Turn an idea or CAD file into a physical prototype quickly, so you can test before you commit.' },
  { title: 'Custom fabrication', icon: 'PrecisionManufacturing', text: 'One-off and small-batch parts printed to your specification.' },
  { title: 'Design for printing', icon: 'DesignServices', text: 'We review and adapt your design so it prints reliably and looks right.' },
  { title: 'Connected print workflow', icon: 'Wifi', text: 'Wireless job submission and monitoring for teams that print often.' },
  { title: 'Repeatable small batches', icon: 'Inventory2', text: 'Documented settings and checks so batch two matches batch one.' },
  { title: 'Consulting', icon: 'Lightbulb', text: 'Guidance on materials, printers and workflow for schools, labs and businesses.' },
];

export const values = [
  { title: 'Repeatable', text: 'Same input, same result - documented and checkable.' },
  { title: 'Honest', text: 'We say clearly what is working today and what is research.' },
  { title: 'Open', text: 'Our process is aligned with ISO/ASTM 52920 practice (aligned, not certified).' },
];

export const faqForBot = `
Company: Magikarp (3D printing / "Future Fabrication" startup, Kerala, India).
Principle: ${principle}
Roadmap phases: ${phases.map((p) => `${p.n}. ${p.title} (${p.status}) - ${p.text}`).join(' ')}
Services: ${services.map((s) => `${s.title} - ${s.text}`).join(' ')}
Honesty notes: Phase 5 (Living) is research only and Phase 6 (Tipler Sphere) is theory only. We do NOT offer organ printing, bioprinting or time travel. Process is aligned with ISO/ASTM 52920 but we are not certified.
`;
