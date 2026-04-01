const nodemailer = require('nodemailer');
const pool = require('../config/database');
const { getCurrentSchoolYear } = require('../config/schoolYear');

// Configuration du transporteur email avec vérification des variables d'environnement
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

// Vérification de la configuration email
if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
    console.warn('[PAYMENT REMINDER] ⚠️ Variables d\'environnement email manquantes');
}

const paymentReminderService = {
        // Envoyer des rappels de paiement pour les versements en retard
        sendOverduePaymentReminders: async(schoolYear = null) => {
            const selectedSchoolYear = schoolYear || getCurrentSchoolYear();

            try {
                // Récupérer les versements en retard
                const [overdueInstallments] = await pool.query(
                    `SELECT 
                    sib.*,
                    i.installment_number,
                    i.due_date,
                    i.amount as installment_amount,
                    c.name as class_name,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_phone
                FROM student_installment_balances sib
                JOIN installments i ON sib.installment_id = i.id
                JOIN classes c ON i.class_id = c.id
                JOIN students s ON sib.student_id = s.id
                WHERE sib.school_year = ? 
                AND sib.balance > 0 
                AND i.due_date < CURDATE()
                AND s.parent_email IS NOT NULL
                AND s.parent_email != ''
                ORDER BY i.due_date ASC`, [selectedSchoolYear]
                );

                console.log(`[PAYMENT REMINDER] ${overdueInstallments.length} versements en retard trouvés`);

                let emailsSent = 0;
                let emailsFailed = 0;
                const failedEmails = [];

                for (const installment of overdueInstallments) {
                    try {
                        const daysOverdue = Math.floor((new Date() - new Date(installment.due_date)) / (1000 * 60 * 60 * 24));

                        const mailOptions = {
                            from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                            to: installment.parent_email,
                            subject: `Rappel de paiement - Versement ${installment.installment_number} (${daysOverdue} jour(s) de retard)`,
                            html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px;">
                                <h2 style="color: #dc3545; margin-bottom: 20px;">⚠️ Rappel de paiement</h2>
                                
                                <p>Bonjour ${installment.parent_first_name || 'Parent'},</p>
                                
                                <p>Nous vous rappelons que le <strong>versement ${installment.installment_number}</strong> 
                                pour votre enfant <strong>${installment.first_name} ${installment.last_name}</strong> 
                                (classe ${installment.class_name}) est en retard.</p>
                                
                                <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
                                    <h3 style="color: #856404; margin-top: 0;">📋 Détails du versement :</h3>
                                    <ul style="color: #856404;">
                                        <li><strong>Montant dû :</strong> ${Number(installment.balance).toLocaleString('fr-FR')} F CFA</li>
                                        <li><strong>Date d'échéance :</strong> ${new Date(installment.due_date).toLocaleDateString('fr-FR')}</li>
                                        <li><strong>Jours de retard :</strong> ${daysOverdue} jour(s)</li>
                                        <li><strong>Montant total du versement :</strong> ${Number(installment.installment_amount).toLocaleString('fr-FR')} F CFA</li>
                                    </ul>
                                </div>
                                
                                <p style="color: #dc3545; font-weight: bold;">
                                    ⚠️ Merci de régulariser cette situation dans les plus brefs délais pour éviter 
                                    des complications administratives.
                                </p>
                                
                                <p>Pour toute question, n'hésitez pas à nous contacter.</p>
                                
                                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                                    <p style="color: #6c757d; font-size: 14px;">
                                        Cordialement,<br>
                                        <strong>L'équipe administrative</strong><br>
                                        ${process.env.SCHOOL_NAME || 'École'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    `
                        };

                        await transporter.sendMail(mailOptions);
                        emailsSent++;

                        console.log(`[PAYMENT REMINDER] Email envoyé à ${installment.parent_email} pour ${installment.first_name} ${installment.last_name}`);

                    } catch (emailError) {
                        console.error(`[PAYMENT REMINDER] Erreur lors de l'envoi de l'email à ${installment.parent_email}:`, emailError);
                        emailsFailed++;
                        failedEmails.push({
                            email: installment.parent_email,
                            student: `${installment.first_name} ${installment.last_name}`,
                            error: emailError.message
                        });
                    }
                }

                return {
                    success: true,
                    total_overdue: overdueInstallments.length,
                    emails_sent: emailsSent,
                    emails_failed: emailsFailed,
                    failed_emails: failedEmails
                };

            } catch (error) {
                console.error('[PAYMENT REMINDER] Erreur lors de l\'envoi des rappels:', error);
                return {
                    success: false,
                    error: error.message
                };
            }
        },

        // Envoyer un rappel de paiement personnalisé
        sendCustomPaymentReminder: async(studentId, installmentId, customMessage = null) => {
                try {
                    // Validation des paramètres
                    if (!studentId || !installmentId) {
                        return {
                            success: false,
                            error: 'ID étudiant et ID versement requis'
                        };
                    }

                    // Récupérer les informations du versement et de l'étudiant
                    const [installmentInfo] = await pool.query(
                        `SELECT 
                    sib.*,
                    i.installment_number,
                    i.due_date,
                    i.amount as installment_amount,
                    c.name as class_name,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_phone
                FROM student_installment_balances sib
                JOIN installments i ON sib.installment_id = i.id
                JOIN classes c ON i.class_id = c.id
                JOIN students s ON sib.student_id = s.id
                WHERE sib.student_id = ? AND sib.installment_id = ?`, [studentId, installmentId]
                    );

                    if (installmentInfo.length === 0) {
                        return {
                            success: false,
                            error: 'Versement non trouvé'
                        };
                    }

                    const installment = installmentInfo[0];

                    if (!installment.parent_email) {
                        return {
                            success: false,
                            error: 'Email du parent non disponible'
                        };
                    }

                    const daysOverdue = Math.floor((new Date() - new Date(installment.due_date)) / (1000 * 60 * 60 * 24));

                    const mailOptions = {
                            from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                            to: installment.parent_email,
                            subject: `Rappel de paiement personnalisé - Versement ${installment.installment_number}`,
                            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px;">
                        <h2 style="color: #dc3545; margin-bottom: 20px;">📧 Rappel de paiement personnalisé</h2>
                        
                        <p>Bonjour ${installment.parent_first_name || 'Parent'},</p>
                        
                        <p>Nous vous contactons concernant le <strong>versement ${installment.installment_number}</strong> 
                        pour votre enfant <strong>${installment.first_name} ${installment.last_name}</strong> 
                        (classe ${installment.class_name}).</p>
                        
                        <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
                            <h3 style="color: #856404; margin-top: 0;">📋 Détails du versement :</h3>
                            <ul style="color: #856404;">
                                <li><strong>Montant dû :</strong> ${Number(installment.balance).toLocaleString('fr-FR')} F CFA</li>
                                <li><strong>Date d'échéance :</strong> ${new Date(installment.due_date).toLocaleDateString('fr-FR')}</li>
                                <li><strong>Jours de retard :</strong> ${daysOverdue} jour(s)</li>
                                <li><strong>Montant total du versement :</strong> ${Number(installment.installment_amount).toLocaleString('fr-FR')} F CFA</li>
                            </ul>
                        </div>
                        
                        ${customMessage ? `
                        <div style="background-color: #d1ecf1; border: 1px solid #bee5eb; padding: 15px; border-radius: 5px; margin: 20px 0;">
                            <h3 style="color: #0c5460; margin-top: 0;">💬 Message personnalisé :</h3>
                            <p style="color: #0c5460;">${customMessage}</p>
                        </div>
                        ` : ''}
                        
                        <p style="color: #dc3545; font-weight: bold;">
                            ⚠️ Merci de régulariser cette situation dans les plus brefs délais.
                        </p>
                        
                        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                            <p style="color: #6c757d; font-size: 14px;">
                                Cordialement,<br>
                                <strong>L'équipe administrative</strong><br>
                                ${process.env.SCHOOL_NAME || 'École'}
                            </p>
                        </div>
                    </div>
                </div>
            `
            };

            await transporter.sendMail(mailOptions);

            return {
                success: true,
                email_sent: true,
                recipient: installment.parent_email,
                student: `${installment.first_name} ${installment.last_name}`,
                installment_number: installment.installment_number
            };

        } catch (error) {
            console.error('[PAYMENT REMINDER] Erreur lors de l\'envoi du rappel personnalisé:', error);
            return {
                success: false,
                error: error.message
            };
        }
    },

    // Envoyer des rappels de paiement programmés (pour les versements qui arrivent à échéance)
    sendUpcomingPaymentReminders: async (daysBefore = 7, schoolYear = null) => {
        const selectedSchoolYear = schoolYear || getCurrentSchoolYear();
        
        try {
            const reminderDate = new Date();
            reminderDate.setDate(reminderDate.getDate() + daysBefore);
            
            // Récupérer les versements qui arrivent à échéance
            const [upcomingInstallments] = await pool.query(
                `SELECT 
                    sib.*,
                    i.installment_number,
                    i.due_date,
                    i.amount as installment_amount,
                    c.name as class_name,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name,
                    s.parent_phone
                FROM student_installment_balances sib
                JOIN installments i ON sib.installment_id = i.id
                JOIN classes c ON i.class_id = c.id
                JOIN students s ON sib.student_id = s.id
                WHERE sib.school_year = ? 
                AND sib.balance > 0 
                AND i.due_date = ?
                AND s.parent_email IS NOT NULL
                AND s.parent_email != ''
                ORDER BY i.due_date ASC`,
                [selectedSchoolYear, reminderDate.toISOString().split('T')[0]]
            );

            console.log(`[PAYMENT REMINDER] ${upcomingInstallments.length} versements à échéance dans ${daysBefore} jours`);

            let emailsSent = 0;
            let emailsFailed = 0;
            const failedEmails = [];

            for (const installment of upcomingInstallments) {
                try {
                    const mailOptions = {
                        from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                        to: installment.parent_email,
                        subject: `Rappel de paiement - Versement ${installment.installment_number} (échéance dans ${daysBefore} jour(s))`,
                        html: `
                            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                                <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px;">
                                    <h2 style="color: #ffc107; margin-bottom: 20px;">📅 Rappel de paiement</h2>
                                    
                                    <p>Bonjour ${installment.parent_first_name || 'Parent'},</p>
                                    
                                    <p>Nous vous rappelons que le <strong>versement ${installment.installment_number}</strong> 
                                    pour votre enfant <strong>${installment.first_name} ${installment.last_name}</strong> 
                                    (classe ${installment.class_name}) arrive à échéance dans ${daysBefore} jour(s).</p>
                                    
                                    <div style="background-color: #d1ecf1; border: 1px solid #bee5eb; padding: 15px; border-radius: 5px; margin: 20px 0;">
                                        <h3 style="color: #0c5460; margin-top: 0;">📋 Détails du versement :</h3>
                                        <ul style="color: #0c5460;">
                                            <li><strong>Montant dû :</strong> ${Number(installment.balance).toLocaleString('fr-FR')} F CFA</li>
                                            <li><strong>Date d'échéance :</strong> ${new Date(installment.due_date).toLocaleDateString('fr-FR')}</li>
                                            <li><strong>Montant total du versement :</strong> ${Number(installment.installment_amount).toLocaleString('fr-FR')} F CFA</li>
                                        </ul>
                                    </div>
                                    
                                    <p style="color: #856404; font-weight: bold;">
                                        ⏰ Merci de prévoir le paiement avant la date d'échéance.
                                    </p>
                                    
                                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6;">
                                        <p style="color: #6c757d; font-size: 14px;">
                                            Cordialement,<br>
                                            <strong>L'équipe administrative</strong><br>
                                            ${process.env.SCHOOL_NAME || 'École'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        `
                    };

                    await transporter.sendMail(mailOptions);
                    emailsSent++;
                    
                } catch (emailError) {
                    console.error(`[PAYMENT REMINDER] Erreur lors de l'envoi de l'email à ${installment.parent_email}:`, emailError);
                    emailsFailed++;
                    failedEmails.push({
                        email: installment.parent_email,
                        student: `${installment.first_name} ${installment.last_name}`,
                        error: emailError.message
                    });
                }
            }

            return {
                success: true,
                total_upcoming: upcomingInstallments.length,
                emails_sent: emailsSent,
                emails_failed: emailsFailed,
                failed_emails: failedEmails
            };

        } catch (error) {
            console.error('[PAYMENT REMINDER] Erreur lors de l\'envoi des rappels programmés:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
};

module.exports = paymentReminderService;