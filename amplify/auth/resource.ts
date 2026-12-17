
import { defineAuth } from '@aws-amplify/backend';

export const auth = defineAuth({
  loginWith: {
    email: true,
  },

  // Only administrators should assign users to these groups
  // after reviewing their verification applications.
  groups: [
    'ADMINS',
    'APPROVED_VOLUNTEERS',
    'APPROVED_NGOS',
  ],
});
