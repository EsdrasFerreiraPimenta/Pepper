// Site languages. English is the text written in index.html; this file holds the Spanish and Portuguese versions.
// To change a sentence: edit it in index.html and update the same English key below.
{
const DICT = {
  // [Spanish, Portuguese]
  'Skip to content': ['Saltar al contenido', 'Pular para o conteúdo'],
  'Home': ['Inicio', 'Início'],
  'Services': ['Servicios', 'Serviços'],
  'How we work': ['Proceso', 'Como atuamos'],
  'Coverage': ['Cobertura', 'Cobertura'],
  'About': ['Nosotros', 'Sobre'],
  'Contact': ['Contacto', 'Contato'],
  'Get in touch': ['Contáctenos', 'Fale conosco'],

  'Field investigations': ['Investigaciones de campo', 'Investigações de campo'],
  'Brand protection': ['Protección de marcas', 'Proteção de marcas'],
  'Brazil': ['Brasil', 'Brasil'],
  'Your Local Partner': ['Su aliado local', 'Seu parceiro local'],
  'for Field Investigations': ['en investigaciones', 'em investigações'],
  'in Brazil.': ['en Brasil.', 'no Brasil.'],
  'Specialized support for international law firms, intellectual property professionals and brand protection companies.': [
    'Apoyo especializado para despachos internacionales, profesionales de propiedad intelectual y empresas de protección de marcas.',
    'Apoio especializado a escritórios internacionais, profissionais de propriedade intelectual e empresas de proteção de marcas.'],
  'Discuss an investigation': ['Consultar una investigación', 'Conversar sobre um caso'],
  'Anti-counterfeiting support': ['Apoyo contra la falsificación', 'Combate à falsificação'],
  'Market investigations': ['Investigación de mercado', 'Investigação de mercado'],
  'Evidence collection': ['Recolección de pruebas', 'Coleta de provas'],
  'Market intelligence': ['Inteligencia de mercado', 'Inteligência de mercado'],

  'Local intelligence.': ['Inteligencia local.', 'Inteligência local.'],
  'On-the-ground execution.': ['Ejecución en terreno.', 'Execução em campo.'],
  'Reliable field investigation and operational support for intellectual property enforcement and brand protection activities in Brazil.': [
    'Investigación de campo y apoyo operativo confiables para la defensa de la propiedad intelectual y la protección de marcas en Brasil.',
    'Investigação de campo e apoio operacional confiáveis para a defesa da propriedade intelectual e a proteção de marcas no Brasil.'],
  'Retail & Market Investigations': ['Investigación en comercios', 'Investigação em comércios'],
  'Retail inspections and identification of suspected counterfeit products.': [
    'Inspecciones en comercios e identificación de productos presuntamente falsificados.',
    'Inspeções no varejo e identificação de produtos com suspeita de falsificação.'],
  'Test Purchases': ['Compras de prueba', 'Compras de teste'],
  'Authorized purchases, product receipt and acquisition documentation.': [
    'Compras autorizadas, recepción del producto y documentación de la adquisición.',
    'Compras autorizadas, recebimento do produto e documentação da aquisição.'],
  'Evidence Collection': ['Recolección de pruebas', 'Coleta de provas'],
  'Photographic records, product details and organized field documentation.': [
    'Registro fotográfico, detalles del producto y documentación de campo organizada.',
    'Registro fotográfico, detalhes do produto e documentação de campo organizada.'],
  'Market Intelligence': ['Inteligencia de mercado', 'Inteligência de mercado'],
  'Business information verification, market mapping and establishment checks.': [
    'Verificación de información empresarial, mapeo de mercado y comprobación de establecimientos.',
    'Verificação de dados empresariais, mapeamento de mercado e checagem de estabelecimentos.'],

  'A clear process. Documented execution.': ['Un proceso claro. Ejecución documentada.', 'Um processo claro. Execução documentada.'],
  'Request & scope': ['Solicitud y alcance', 'Pedido e escopo'],
  'We review the objectives, location, instructions and expected deliverables.': [
    'Revisamos los objetivos, la ubicación, las instrucciones y los entregables esperados.',
    'Analisamos os objetivos, o local, as instruções e as entregas esperadas.'],
  'Planning': ['Planificación', 'Planejamento'],
  'We confirm feasibility, operational steps, timeline and expenses.': [
    'Confirmamos la viabilidad, las etapas operativas, el plazo y los gastos.',
    'Confirmamos a viabilidade, as etapas, o prazo e as despesas.'],
  'Field execution': ['Ejecución en campo', 'Execução em campo'],
  'We carry out the agreed purchases, inspections or local checks.': [
    'Realizamos las compras, inspecciones o verificaciones locales acordadas.',
    'Realizamos as compras, inspeções ou verificações locais combinadas.'],
  'Reporting': ['Informe', 'Relatório'],
  'We deliver organized records and documentation within the agreed scope.': [
    'Entregamos registros y documentación organizados dentro del alcance acordado.',
    'Entregamos registros e documentação organizados dentro do escopo combinado.'],
  'Label and markings': ['Etiqueta y marcas', 'Etiqueta e marcações'],
  'Stitching': ['Costuras', 'Costuras'],
  'Materials and finish': ['Materiales y acabado', 'Materiais e acabamento'],
  'Sole construction': ['Suela', 'Solado'],

  'Reliable local support. International standards.': ['Apoyo local confiable. Estándares internacionales.', 'Apoio local confiável. Padrão internacional.'],
  'We combine local market knowledge with a legal background and a practical understanding of intellectual property matters.': [
    'Combinamos el conocimiento del mercado local con formación jurídica y una comprensión práctica de la propiedad intelectual.',
    'Unimos o conhecimento do mercado local à formação jurídica e a uma visão prática da propriedade intelectual.'],
  'Local Presence': ['Presencia local', 'Presença local'],
  'Based in Paraná, with regional field coverage.': ['Con sede en Paraná y cobertura regional en campo.', 'Baseados no Paraná, com atuação regional em campo.'],
  'Legal Background': ['Formación jurídica', 'Formação jurídica'],
  'Professional experience in law and intellectual property.': ['Experiencia profesional en derecho y propiedad intelectual.', 'Experiência profissional em direito e propriedade intelectual.'],
  'Evidence-Oriented': ['Enfoque en pruebas', 'Foco em provas'],
  'Structured records and clear documentation of field activities.': ['Registros estructurados y documentación clara de las actividades.', 'Registros estruturados e documentação clara das atividades.'],
  'International Cooperation': ['Cooperación internacional', 'Cooperação internacional'],
  'Direct communication with international professionals.': ['Comunicación directa con profesionales de otros países.', 'Comunicação direta com profissionais de outros países.'],

  'Local knowledge.': ['Conocimiento local.', 'Conhecimento local.'],
  'Regional reach.': ['Alcance regional.', 'Alcance regional.'],
  'Our initial operational coverage includes key cities in northern Paraná:': [
    'Nuestra cobertura inicial incluye las principales ciudades del norte de Paraná:',
    'Nossa cobertura inicial inclui as principais cidades do norte do Paraná:'],
  'Additional locations may be considered depending on project requirements and operational feasibility.': [
    'Podemos evaluar otras localidades según las necesidades del proyecto y la viabilidad operativa.',
    'Outras localidades podem ser avaliadas conforme o projeto e a viabilidade operacional.'],


  'Need local support in Brazil?': ['¿Necesita apoyo local en Brasil?', 'Precisa de apoio local no Brasil?'],
  'Tell us about your investigation requirements. We will review the scope and discuss a suitable approach.': [
    'Cuéntenos qué necesita investigar. Revisaremos el alcance y propondremos el enfoque adecuado.',
    'Conte o que precisa ser investigado. Vamos analisar o escopo e propor a melhor abordagem.'],
  'Founder, Brazil Field Intelligence': ['Fundador, Brazil Field Intelligence', 'Fundador, Brazil Field Intelligence'],
  'Paraná, Brazil': ['Paraná, Brasil', 'Paraná, Brasil'],
  'Full name': ['Nombre completo', 'Nome completo'],
  'Company or law firm': ['Empresa o despacho', 'Empresa ou escritório'],
  'Professional email': ['Correo profesional', 'E-mail profissional'],
  'How can we assist?': ['¿Cómo podemos ayudar?', 'Como podemos ajudar?'],
  'Briefly describe the investigation, location and requested support.': [
    'Describa brevemente la investigación, la ubicación y el apoyo solicitado.',
    'Descreva brevemente a investigação, o local e o apoio desejado.'],
  'Send inquiry': ['Enviar consulta', 'Enviar consulta'],
  'Opens your email app with the inquiry filled in.': ['Abre su aplicación de correo con la consulta completada.', 'Abre seu aplicativo de e-mail com a consulta preenchida.'],
  'Independent field investigation support in Brazil': ['Apoyo independiente en investigaciones de campo en Brasil', 'Apoio independente em investigações de campo no Brasil'],

  // Messages written by script.js
  'Fake': ['Falso', 'Falso'],
  'Original': ['Original', 'Original'],
  'Hello, I would like to discuss an investigation in Brazil.': [
    'Hola, me gustaría consultar una investigación en Brasil.',
    'Olá, gostaria de conversar sobre uma investigação no Brasil.'],
  'Investigation inquiry': ['Consulta sobre investigación', 'Consulta sobre investigação'],
  'Name': ['Nombre', 'Nome'],
  'Company': ['Empresa', 'Empresa'],
  'Email': ['Correo', 'E-mail'],
  'Finish sending in your email app. If it did not open, write to': [
    'Termine el envío en su aplicación de correo. Si no se abrió, escriba a',
    'Conclua o envio no seu aplicativo de e-mail. Se ele não abriu, escreva para'],

  // Descriptions read by screen readers and search engines
  'Open navigation': ['Abrir menú', 'Abrir menu'],
  'Close navigation': ['Cerrar menú', 'Fechar menu'],
  'Chat on WhatsApp': ['Escribir por WhatsApp', 'Conversar no WhatsApp'],

  // Founder credentials
  'Master\'s degree': ['Maestría', 'Mestrado'],
  'Specialization': ['Especialización', 'Especialização'],
  'Law degree': ['Título en Derecho', 'Graduação em Direito'],

  // About ('About' itself is translated with the menu above)
  'Show the photograph in colour': ['Ver la fotografía en color', 'Ver a fotografia colorida'],
  'Founder · Brazil Field Intelligence': ['Fundador · Brazil Field Intelligence', 'Fundador · Brazil Field Intelligence'],
  'Intellectual Property and Technology Transfer for Innovation': [
    'Propiedad Intelectual y Transferencia de Tecnología para la Innovación',
    'Propriedade Intelectual e Transferência de Tecnologia para a Inovação'],
  'Business Law and Intellectual Property': ['Derecho Empresarial y Propiedad Intelectual', 'Direito Empresarial e Propriedade Intelectual'],
  'State University of Londrina': ['Universidad Estatal de Londrina', 'Universidade Estadual de Londrina'],
  'Professional registration': ['Inscripción profesional', 'Registro profissional'],

  // Descriptions
  'Sneaker being examined': ['Zapatilla en análisis', 'Tênis em análise'],
  'Main': ['Principal', 'Principal'],
  'Language': ['Idioma', 'Idioma'],
  'Quick contact': ['Contacto rápido', 'Contato rápido'],
  'Sneaker, T-shirt, handbag, perfume bottle, watch, sunglasses and cap on an evidence table, with a cardboard tag stamped FAKE': [
    'Zapatilla, camiseta, bolso, perfume, reloj, gafas de sol y gorra, con una etiqueta de cartón sellada como FAKE',
    'Tênis, camiseta, bolsa, perfume, relógio, óculos de sol e boné, com uma etiqueta de papelão carimbada como FAKE'],
  'Map of Brazil zooming into Paraná: Londrina, Apucarana, Maringá, Arapongas and Cianorte': [
    'Mapa de Brasil con acercamiento a Paraná: Londrina, Apucarana, Maringá, Arapongas y Cianorte',
    'Mapa do Brasil aproximando no Paraná: Londrina, Apucarana, Maringá, Arapongas e Cianorte'],
  'Field investigations, test purchases and anti-counterfeiting support in Brazil for international law firms, IP professionals and brand protection teams.': [
    'Investigaciones de campo, compras de prueba y apoyo contra la falsificación en Brasil para despachos internacionales, profesionales de PI y equipos de protección de marcas.',
    'Investigações de campo, compras de teste e combate à falsificação no Brasil para escritórios internacionais, profissionais de PI e equipes de proteção de marcas.'],
};

const LANGS = ['en', 'es', 'pt'];
const listeners = [];
let lang = 'en';

const t = en => (lang === 'en' ? en : DICT[en]?.[lang === 'es' ? 0 : 1] ?? en);

// Remember every English original once, then swap in the chosen language.
const texts = [], attrs = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode, en = node.nodeValue.trim();
  if (DICT[en] && !node.parentElement.closest('#lit, script, .lang')) texts.push([node, node.nodeValue, en]);
}
for (const el of document.querySelectorAll('[placeholder], [aria-label], [alt], meta[name="description"]')) {
  for (const name of ['placeholder', 'aria-label', 'alt', 'content']) {
    const en = el.getAttribute(name);
    if (DICT[en]) attrs.push([el, name, en]);
  }
}
const whatsapp = [...document.querySelectorAll('a[href^="https://wa.me/"]')];

function set(next) {
  lang = LANGS.includes(next) ? next : 'en';
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  for (const [node, original, en] of texts) node.nodeValue = original.replace(en, () => t(en));
  for (const [el, name, en] of attrs) el.setAttribute(name, t(en));
  for (const a of whatsapp) a.href = `${a.href.split('?')[0]}?text=${encodeURIComponent(t('Hello, I would like to discuss an investigation in Brazil.'))}`;
  for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
  listeners.forEach(fn => fn());
}

for (const b of document.querySelectorAll('.lang button')) {
  b.addEventListener('click', () => {
    set(b.dataset.lang);
    try { localStorage.setItem('bfi-lang', lang); } catch { /* the choice just is not remembered */ }
  });
}

window.BFI_LANG = { t, onChange: fn => listeners.push(fn) };

// English unless the visitor picked another language, or a link asks for one (?lang=es).
let saved = null;
try { saved = localStorage.getItem('bfi-lang'); } catch { /* storage can be blocked */ }
set(new URLSearchParams(location.search).get('lang') || saved || 'en');
}
