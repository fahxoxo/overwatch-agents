const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * Generates a PDF report for an incident.
 * @param {Object} incidentData - The data object containing incident details.
 */
function generateReport(incidentData) {
    try {
        const reportsDir = path.join(__dirname, '..', 'reports');

        // Ensure reports directory exists
        if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir, { recursive: true });
        }

        const timestamp = Date.now();
        const fileName = `report-${timestamp}.pdf`;
        const filePath = path.join(reportsDir, fileName);

        const doc = new PDFDocument();
        const stream = fs.createWriteStream(filePath);
        doc.pipe(stream);

        // Header: CONFIDENTIAL REPORT (Large, Red)
        doc.fillColor('red')
            .fontSize(26)
            .text('CONFIDENTIAL REPORT', { align: 'center' });

        doc.moveDown();

        // Incident Details
        doc.fillColor('black')
            .fontSize(14)
            .text(`Generated on: ${new Date().toLocaleString()}`)
            .moveDown();

        doc.fontSize(18)
            .text('Incident Details:', { underline: true })
            .moveDown(0.5);

        // Pretty print the incident data
        const dataString = JSON.stringify(incidentData, null, 2);
        doc.fontSize(12)
            .font('Courier')
            .text(dataString);

        doc.end();

        console.log(`📄 PDF Report generated: ${filePath}`);
        return filePath;
    } catch (error) {
        console.error('❌ Error generating PDF report:', error);
        throw error;
    }
}

module.exports = { generateReport };
