const nodemailer = require('nodemailer');

const transpoter = nodemailer.createTransport({
  service: 'gmail',
  secure: true,
  port: 465,
  auth: {
    user: 'ziafsheikh@gmail.com',
    pass: 'ufle wpsy qcuv xuzi',
  },
});

const sendingEmail = async (to, subject, text) => {
  const options = {
    from: 'ziafsheikh@gmail.com',
    to,
    subject,
    text,
  };

  await transpoter.sendMail(options);
  console.log(`Email send to ${to}`);
};

module.exports = sendingEmail;
