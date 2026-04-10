import resend
from app.core.config import settings

resend.api_key = settings.RESEND_API_KEY

async def send_verification_email(email: str, name: str, token: str):
    verification_url = f"{settings.FRONTEND_URL}/verify-email?token={token}"
    
    try:
        params = {
            "from": "noreply@yourdomain.com",
            "to": [email],
            "subject": "Verify your email - AI Agent Builder",
            "html": f"""
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>Welcome to AI Agent Builder, {name}!</h2>
                <p>Please verify your email address by clicking the button below:</p>
                <a href="{verification_url}" 
                   style="background-color: #3B82F6; color: white; padding: 12px 24px; 
                          text-decoration: none; border-radius: 6px; display: inline-block;"
                >Verify Email</a>
                <p>Or copy and paste this link in your browser:</p>
                <p>{verification_url}</p>
                <p>This link will expire in 24 hours.</p>
            </div>
            """
        }
        
        email_response = resend.Emails.send(params)
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False