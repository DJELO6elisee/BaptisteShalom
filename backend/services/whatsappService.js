const twilio = require('twilio');
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappFrom = process.env.TWILIO_WHATSAPP_FROM; // ex: 'whatsapp:+14155238886'
const schoolName = process.env.SCHOOL_NAME || 'Votre établissement';
const client = twilio(accountSid, authToken);

console.log('[WHATSAPP SERVICE] TWILIO_ACCOUNT_SID:', process.env.TWILIO_ACCOUNT_SID);
console.log('[WHATSAPP SERVICE] TWILIO_AUTH_TOKEN:', process.env.TWILIO_AUTH_TOKEN ? '***' : '(vide)');
console.log('[WHATSAPP SERVICE] TWILIO_WHATSAPP_FROM:', process.env.TWILIO_WHATSAPP_FROM);
if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || !process.env.TWILIO_WHATSAPP_FROM) {
    console.error('[WHATSAPP SERVICE] Erreur: une ou plusieurs variables d\'environnement Twilio sont manquantes.');
}

const whatsappService = {
        sendPaymentNotification: async({
            to, // ex: '+225xxxxxxxxx' (numéro international sans espaces)
            parent_first_name,
            student_first_name,
            student_last_name,
            class_name,
            amount,
            date,
            reste_a_payer
        }) => {
            if (!to) return { success: false, error: 'Numéro du parent manquant' };
            const message =
                `*${schoolName}*
` +
                `Bonjour ${parent_first_name || ''},\n` +
                `Un paiement de ${Number(amount).toLocaleString('fr-FR')} F CFA a été enregistré pour votre enfant ${student_first_name} ${student_last_name} (${class_name}) le ${new Date(date).toLocaleDateString('fr-FR')}.\n` +
                `Reste à payer : ${Number(reste_a_payer).toLocaleString('fr-FR')} F CFA\n` +
                `- ${schoolName}`;
            try {
                const result = await client.messages.create({
                    from: whatsappFrom,
                    to: `whatsapp:${to}`,
                    body: message
                });
                return { success: true, sid: result.sid };
            } catch (error) {
                return { success: false, error: error.message };
            }
        },

        sendDiscountNotification: async({
                to, // ex: '+225xxxxxxxxx' (numéro international sans espaces)
                parent_first_name,
                student_first_name,
                student_last_name,
                discount_type,
                amount,
                reason,
                date
            }) => {
                if (!to) return { success: false, error: 'Numéro du parent manquant' };
                const message =
                    `*${schoolName}*
` +
                    `Bonjour ${parent_first_name || ''},\n` +
                    `Une réduction de ${Number(amount).toLocaleString('fr-FR')} F CFA a été approuvée pour votre enfant ${student_first_name} ${student_last_name}.\n` +
                    `Type : ${discount_type}\n` +
                    `Date d'approbation : ${new Date(date).toLocaleDateString('fr-FR')}\n` +
                    `${reason ? `Raison : ${reason}\n` : ''}` +
            `Cette réduction sera automatiquement appliquée lors des prochains paiements.\n` +
            `- ${schoolName}`;
        try {
            const result = await client.messages.create({
                from: whatsappFrom,
                to: `whatsapp:${to}`,
                body: message
            });
            return { success: true, sid: result.sid };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
};

module.exports = whatsappService;