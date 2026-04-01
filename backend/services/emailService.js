const nodemailer = require('nodemailer');
const emailConfig = require('../config/emailConfig');

// Configuration du transporteur email
const transporter = nodemailer.createTransport(emailConfig.emailConfig);

const emailService = {
        // Envoyer les informations de connexion à un nouvel administrateur
        sendAdminCredentials: async(adminData) => {
                const { email, first_name, last_name, password, role, contact, civilité } = adminData;

                const roleLabel = {
                    'admin': 'Administrateur',
                    'secretary': 'Secrétaire',
                    'éducateur': 'Éducateur',
                    'comptable': 'Comptable',
                    'directeur_etudes': 'Directeur des études',
                    'directeur_general': 'Directeur général',
                    'censeur': 'Censeur',
                    'proviseur': 'Proviseur',
                    'principal': 'Principal',
                    'econome': 'Économe'
                }[role] || role;

                const htmlContent = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f7fa;">
                <div style="background-color: #1976d2; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                    <h1 style="margin: 0; font-size: 24px;">Bienvenue dans ${emailConfig.schoolName}</h1>
                </div>
                
                <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h2 style="color: #1976d2; margin-bottom: 20px;">Vos informations de connexion</h2>
                    
                    <p>Bonjour ${civilité} ${first_name} ${last_name},</p>
                    
                    <p>Votre compte ${roleLabel} a été créé avec succès dans le système de gestion scolaire.</p>
                    
                    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #1976d2;">
                        <h3 style="color: #1976d2; margin-top: 0;">Informations de connexion :</h3>
                        <p><strong>Email :</strong> ${email}</p>
                        <p><strong>Mot de passe :</strong> ${password}</p>
                        <p><strong>Rôle :</strong> ${roleLabel}</p>
                        ${contact ? `<p><strong>Contact :</strong> ${contact}</p>` : ''}
                    </div>
                    
                    <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
                        <h4 style="color: #856404; margin-top: 0;">⚠️ Important :</h4>
                        <ul style="color: #856404; margin: 10px 0;">
                            <li>Conservez ces informations en lieu sûr</li>
                            <li>Changez votre mot de passe après votre première connexion</li>
                            <li>Ne partagez jamais vos identifiants</li>
                        </ul>
                    </div>
                    
                    <p>Vous pouvez maintenant vous connecter à votre tableau de bord en utilisant ces identifiants.</p>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="${emailConfig.frontendUrl}/secretary-login" style="background-color: #1976d2; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                            Se connecter
                        </a>
                    </div>
                    
                    <p style="color: #666; font-size: 14px; margin-top: 30px;">
                        Si vous avez des questions, contactez l'administrateur système.
                    </p>
                </div>
            </div>
        `;

        const mailOptions = {
            from: emailConfig.emailConfig.auth.user,
            to: email,
            subject: `Création de votre compte ${roleLabel} - ${emailConfig.schoolName}`,
            html: htmlContent
        };

        try {
            const info = await transporter.sendMail(mailOptions);
            console.log('Email envoyé avec succès:', info.messageId);
            return { success: true, messageId: info.messageId };
        } catch (error) {
            console.error('Erreur lors de l\'envoi de l\'email:', error);
            return { success: false, error: error.message };
        }
    },
    // Envoyer une notification de paiement au parent
    sendPaymentNotification: async ({
        to,
        parent_first_name,
        parent_last_name,
        student_first_name,
        student_last_name,
        class_name,
        amount,
        date,
        reste_a_payer
    }) => {
        const schoolName = process.env.SCHOOL_NAME || emailConfig.schoolName || 'Votre établissement';
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f7fa;">
                <div style="background-color: #1976d2; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                    <h2 style="margin: 0;">${schoolName}</h2>
                    <h3 style="margin: 0; font-weight: normal;">Notification de Paiement Scolarité</h3>
                </div>
                <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <p>Bonjour ${parent_first_name || ''} ${parent_last_name || ''},</p>
                    <p>Nous vous informons qu'un paiement de <b>${Number(amount).toLocaleString('fr-FR')} F CFA</b> a été enregistré pour votre enfant <b>${student_first_name} ${student_last_name}</b> en classe de <b>${class_name}</b> le <b>${new Date(date).toLocaleDateString('fr-FR')}</b>.</p>
                    <p><b>Reste à payer :</b> ${Number(reste_a_payer).toLocaleString('fr-FR')} F CFA</p>
                    <p>Merci de votre confiance.<br><b>L'équipe administrative - ${schoolName}</b></p>
                </div>
            </div>
        `;
        const mailOptions = {
            from: emailConfig.emailConfig.auth.user,
            to,
            subject: `Paiement scolarité enregistré pour ${student_first_name} ${student_last_name} - ${schoolName}`,
            html: htmlContent
        };
        try {
            const info = await transporter.sendMail(mailOptions);
            return { success: true, messageId: info.messageId };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    // Envoyer une notification de réduction au parent
    sendDiscountNotification: async ({
        to,
        parent_first_name,
        parent_last_name,
        student_first_name,
        student_last_name,
        discount_type,
        amount,
        reason,
        date
    }) => {
        const schoolName = process.env.SCHOOL_NAME || emailConfig.schoolName || 'Votre établissement';
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f7fa;">
                <div style="background-color: #28a745; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                    <h2 style="margin: 0;">${schoolName}</h2>
                    <h3 style="margin: 0; font-weight: normal;">Notification de Réduction Scolarité</h3>
                </div>
                <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <p>Bonjour ${parent_first_name || ''} ${parent_last_name || ''},</p>
                    <p>Nous vous informons qu'une réduction de <b>${Number(amount).toLocaleString('fr-FR')} F CFA</b> a été approuvée pour votre enfant <b>${student_first_name} ${student_last_name}</b>.</p>
                    <div style="background-color: #d4edda; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #28a745;">
                        <h4 style="color: #155724; margin-top: 0;">Détails de la réduction :</h4>
                        <p><strong>Type de réduction :</strong> ${discount_type}</p>
                        <p><strong>Montant :</strong> ${Number(amount).toLocaleString('fr-FR')} F CFA</p>
                        <p><strong>Date d'approbation :</strong> ${new Date(date).toLocaleDateString('fr-FR')}</p>
                        ${reason ? `<p><strong>Raison :</strong> ${reason}</p>` : ''}
                    </div>
                    <p>Cette réduction sera automatiquement appliquée lors des prochains paiements de scolarité.</p>
                    <p>Merci de votre confiance.<br><b>L'équipe administrative - ${schoolName}</b></p>
                </div>
            </div>
        `;
        const mailOptions = {
            from: emailConfig.emailConfig.auth.user,
            to,
            subject: `Réduction scolarité approuvée pour ${student_first_name} ${student_last_name} - ${schoolName}`,
            html: htmlContent
        };
        try {
            const info = await transporter.sendMail(mailOptions);
            return { success: true, messageId: info.messageId };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
};

module.exports = emailService;