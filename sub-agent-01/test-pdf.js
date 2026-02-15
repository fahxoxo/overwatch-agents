const { generateReport } = require('./agents/pdf-agent');

const testData = {
    incidentId: 'INC-2026-001',
    type: 'Fire',
    location: {
        lat: 13.7563,
        lng: 100.5018,
        address: 'Bangkok, Thailand'
    },
    severity: 'High',
    status: 'Active',
    description: 'Structure fire reported in the city center.'
};

console.log('Testing PDF Generation...');
const filePath = generateReport(testData);
console.log('Success! Report should be at:', filePath);
