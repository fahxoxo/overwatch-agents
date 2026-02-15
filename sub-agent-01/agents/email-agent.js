const nodemailer = require('nodemailer');

/**
 * Sends an email alert for an incident using Ethereal (Fake SMTP).
 * @param {Object} incidentData - The data object containing incident details.
 */
async function sendEmail(incidentData) {
    try {
        // Create a test account (Ethereal)
        let testAccount = await nodemailer.createTestAccount();

        // Create transporter
        let transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: testAccount.user, // generated ethereal user
                pass: testAccount.pass, // generated ethereal password
            },
        });

        // Send mail with defined transport object
        let info = await transporter.sendMail({
            from: '"Overwatch System" <system@overwatch.ai>',
            to: "commander@overwatch.ai",
            subject: `🚨 Incident Alert: ${incidentData.type || 'Alert'}`,
            text: `Incident details: ${JSON.stringify(incidentData, null, 2)}`,
            html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee;">
                    <h2 style="color: #d32f2f;">🚨 Incident Reported: ${incidentData.type || 'Alert'}</h2>
                    <p><strong>Description:</strong> ${incidentData.description || '-'}</p>
                    <p><strong>Severity:</strong> ${incidentData.severity || '-'}</p>
                    <p><strong>Location:</strong> ${incidentData.location ? incidentData.location.address : '-'}</p>
                    <hr>
                    <p style="font-size: 12px; color: #777;">Overwatch AI System - Automated Notification</p>
                </div>
            `,
        });

        console.log("📨 Message sent: %s", info.messageId);
        // Important: Link to see the email
        console.log("🔗 Preview URL: %s", nodemailer.getTestMessageUrl(info));

        return info;
    } catch (error) {
        console.error('❌ Error sending email:', error);
    }
}

module.exports = { sendEmail };
