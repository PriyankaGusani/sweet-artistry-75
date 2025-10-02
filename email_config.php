<?php
// Email Configuration for Sweet Artistry
// This file contains SMTP settings for better email delivery

// SMTP Configuration (Optional - for better email delivery)
// Uncomment and configure these settings if you want to use SMTP instead of PHP mail()

/*
// Gmail SMTP Configuration
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'sweet.artistry75@gmail.com');
define('SMTP_PASSWORD', 'your_app_password_here'); // Use App Password, not regular password
define('SMTP_ENCRYPTION', 'tls');

// Alternative: Use PHPMailer for better email delivery
// Download PHPMailer from: https://github.com/PHPMailer/PHPMailer
// Then uncomment the following lines in send_email.php:

/*
require_once 'PHPMailer/PHPMailer.php';
require_once 'PHPMailer/SMTP.php';
require_once 'PHPMailer/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Replace the mail() function with PHPMailer code
$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USERNAME;
    $mail->Password   = SMTP_PASSWORD;
    $mail->SMTPSecure = SMTP_ENCRYPTION;
    $mail->Port       = SMTP_PORT;

    // Recipients
    $mail->setFrom('noreply@sweetartistry.com', 'Sweet Artistry Website');
    $mail->addAddress($to);
    $mail->addReplyTo($email, $name);

    // Content
    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = $emailBody;

    $mail->send();
    echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Failed to send email: ' . $mail->ErrorInfo]);
}
*/

// Instructions for setting up Gmail App Password:
// 1. Go to your Google Account settings
// 2. Enable 2-Factor Authentication
// 3. Go to App Passwords section
// 4. Generate a new app password for "Mail"
// 5. Use this app password in SMTP_PASSWORD above
// 6. Never use your regular Gmail password

?>



