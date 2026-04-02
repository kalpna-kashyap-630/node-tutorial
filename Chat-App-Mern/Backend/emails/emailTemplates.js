export const createWelcomeEmailTemplate = ({ name,CLIENT_URL}) => {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
      <div style="max-width: 500px; margin: auto; background: #ffffff; padding: 20px; border-radius: 8px;">
        
        <h2 style="color: #333;">Welcome to ${appName} 👋</h2>
        
        <p style="color: #555; font-size: 16px;">
          Hi ${name || "User"},
        </p>

        <p style="color: #555; font-size: 16px;">
          Your verification code is:
        </p>

        <h1 style="text-align: center; color: #007bff; letter-spacing: 5px;">
          ${otp}
        </h1>

        <p style="color: #555; font-size: 14px;">
          This code will expire in 10 minutes. Please do not share it with anyone.
        </p>

        <hr style="margin: 20px 0;" />

        <p style="color: #888; font-size: 12px;">
          If you didn’t request this email, you can safely ignore it.
        </p>

        <p style="color: #888; font-size: 12px;">
          — Team ${appName}
        </p>

      </div>
    </div>
  `;
};
