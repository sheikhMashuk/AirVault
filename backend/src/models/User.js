import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const ABN_WEIGHTS = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];

// Checksum published at https://abr.business.gov.au/Help/AbnFormat
function isValidAbn(abn) {
  if (!/^[1-9]\d{10}$/.test(abn)) return false;
  const digits = [...abn].map(Number);
  digits[0] -= 1;
  const sum = digits.reduce((total, digit, index) => total + digit * ABN_WEIGHTS[index], 0);
  return sum % 89 === 0;
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPassword(password) {
  return password.length >= 8 && Buffer.byteLength(password) <= 72;
}

function removeSpaces(value) {
  return typeof value === 'string' ? value.replace(/\s/g, '') : value;
}

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Enter your full name.'],
      trim: true,
      maxlength: [80, 'Use 80 characters or fewer.'],
    },
    businessName: {
      type: String,
      required: [true, 'Enter your business name.'],
      trim: true,
      maxlength: [120, 'Use 120 characters or fewer.'],
    },
    abn: {
      type: String,
      required: [true, 'Enter your ABN.'],
      set: removeSpaces,
      validate: [isValidAbn, 'This ABN is not valid. Check all 11 digits.'],
    },
    licenceNumber: {
      type: String,
      required: [true, 'Enter your ARC licence number.'],
      set: removeSpaces,
      uppercase: true,
      match: [/^[A-Z0-9-]{4,15}$/, 'Enter the number shown on your ARC licence.'],
    },
    email: {
      type: String,
      required: [true, 'Enter your email address.'],
      unique: true,
      lowercase: true,
      trim: true,
      validate: [isValidEmail, 'Enter a valid email address.'],
    },
    password: {
      type: String,
      required: [true, 'Enter a password.'],
      select: false,
      validate: [isValidPassword, 'Use 8 to 72 characters.'],
    },
    role: {
      type: String,
      enum: ['customer', 'admin'],
      default: 'customer',
    },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform(doc, user) {
        user.id = doc.id;
        delete user._id;
        delete user.password;
        return user;
      },
    },
  },
);

userSchema.pre('save', async function hashPassword() {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

userSchema.methods.checkPassword = function checkPassword(password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model('User', userSchema);
