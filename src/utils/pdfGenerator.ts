import { jsPDF } from 'jspdf';
import type { Acta } from '../lib/supabase';

function drawFormosaLogo(doc: jsPDF, x: number, y: number, size: number) {
  const centerX = x;
  const centerY = y;
  const radius = size / 2;

  doc.setLineWidth(0.5);
  doc.circle(centerX, centerY, radius);
  doc.circle(centerX, centerY, radius - 2);

  doc.setFontSize(4);
  doc.setFont('helvetica', 'bold');

  const textRadius = radius - 1;
  const angleStep = 8;
  let angle = 90;
  const topText = 'PROVINCIA DE FORMOSA';

  for (let i = 0; i < topText.length; i++) {
    const char = topText[i];
    const rad = (angle * Math.PI) / 180;
    const charX = centerX + textRadius * Math.cos(rad);
    const charY = centerY - textRadius * Math.sin(rad);
    doc.text(char, charX, charY, { angle: 90 - angle });
    angle -= angleStep;
  }

  doc.rect(centerX - 3, centerY - 4, 6, 8, 'F');
  doc.setFillColor(255, 255, 255);
  doc.rect(centerX - 2, centerY - 2, 1.5, 3, 'F');
  doc.rect(centerX + 0.5, centerY - 2, 1.5, 3, 'F');

  doc.setFillColor(0, 0, 0);
  doc.ellipse(centerX, centerY - 5, 3, 1.5, 'F');

  angle = -90;
  const bottomText = 'MIN. DE COORD. Y PLANIF.';
  for (let i = 0; i < bottomText.length; i++) {
    const char = bottomText[i];
    const rad = (angle * Math.PI) / 180;
    const charX = centerX + textRadius * Math.cos(rad);
    const charY = centerY - textRadius * Math.sin(rad);
    doc.text(char, charX, charY, { angle: 90 - angle });
    angle += angleStep;
  }
}

export function generateActaPDF(data: Acta): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let yPosition = 20;

  doc.setFontSize(8);
  doc.text('SUBSECRETARÍA DE', 20, yPosition);
  doc.text('MINISTERIO', pageWidth / 2 - 10, yPosition);
  doc.text('TODOS', pageWidth - 60, yPosition);
  doc.text('GOBIERNO', pageWidth - 30, yPosition);

  yPosition += 4;
  doc.text('DEFENSA AL CONSUMIDOR', 20, yPosition);
  doc.text('DE ECONOMÍA,', pageWidth / 2 - 10, yPosition);
  doc.text('UNIDOS', pageWidth - 60, yPosition);
  doc.text('DE FORMOSA', pageWidth - 30, yPosition);

  yPosition += 4;
  doc.text('Y USUARIO', 20, yPosition);
  doc.text('HACIENDA Y FINANZAS', pageWidth / 2 - 10, yPosition);

  yPosition += 15;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`ACTA Nº ${data.acta_numero}`, pageWidth / 2, yPosition, { align: 'center' });

  yPosition += 15;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');

  const mainText = `En la Provincia de Formosa, a los ${data.dia_mes} días del mes de ${data.mes} del año ${data.anio}, siendo las ......... hs., los inspectores abajo firmantes, quienes se identifican como ${data.inspector_nombre}, DNI Nº ${data.inspector_dni}, y ${data.inspector_cargo}, DNI Nº ${data.dni_supervision}, del Dpto. de Supervisión y Verificación de la Subsecretaría de Defensa al Consumidor y Usuario, en uso de las facultades y atribuciones conferidas por el artículo 41° de la Ley 24.240 de Defensa del Consumidor y Ley Provincial Nº 1480 de Procedimiento Administrativo para la Defensa de los Derechos del Consumidor y usuario; se constituyen en la Firma Comercial – Razón Social ${data.firma_comercial} dedicada al rubro ${data.razon_social}, CUIT Nº ${data.cuit}, ubicada en ${data.ubicacion} de ${data.localidad}, siendo atendidos por ${data.atencion_nombre}, quien acredita su identidad con DNI Nº ${data.atencion_dni}, y manifiesta desempeñarse como ${data.atencion_cargo} de la firma comercial inspeccionada. Seguidamente, se procede a practicar una inspección en presencia y conformidad del inspeccionado.`;

  const splitText = doc.splitTextToSize(mainText, pageWidth - 40);
  doc.text(splitText, 20, yPosition);
  yPosition += splitText.length * 5 + 10;

  doc.setFont('helvetica', 'bold');
  doc.text('CONSTATÁNDOSE:', 20, yPosition);
  yPosition += 8;

  doc.setFont('helvetica', 'normal');
  const observaciones = data.observaciones || 'Sin observaciones';
  const splitObservaciones = doc.splitTextToSize(observaciones, pageWidth - 40);
  doc.text(splitObservaciones, 20, yPosition);
  yPosition += splitObservaciones.length * 5 + 20;

  if (yPosition > 230) {
    doc.addPage();
    yPosition = 20;
  }

  const signatureY = yPosition + 20;

  doc.line(20, signatureY, 70, signatureY);
  doc.setFontSize(8);
  doc.text('Sello y firma del Inspeccionado', 22, signatureY + 5);

  drawFormosaLogo(doc, pageWidth / 2, signatureY - 10, 20);
  doc.line(pageWidth / 2 - 25, signatureY, pageWidth / 2 + 25, signatureY);
  doc.text('Firma del Inspector', pageWidth / 2 - 23, signatureY + 5);

  doc.line(140, signatureY, 190, signatureY);
  doc.text('Firma del Inspector', 142, signatureY + 5);

  doc.setFontSize(7);
  doc.text('Subsecretaría de Defensa al Consumidor - José María Uriburu 820 - 2do Piso - Teléfono 3704-434378', pageWidth / 2, 285, { align: 'center' });

  doc.save(`Acta_${data.acta_numero}_${data.firma_comercial.replace(/\s+/g, '_')}.pdf`);
}
