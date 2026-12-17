
import {
  type ClientSchema,
  a,
  defineData,
} from '@aws-amplify/backend';

const schema = a.schema({

  // Basic user profile
  UserProfile: a.model({
    fullName: a.string().required(),
    email: a.email().required(),
    phone: a.string(),
    role: a.enum([
      'DONOR',
      'VOLUNTEER',
      'NGO',
      'ADMIN',
    ]),
  }).authorization((allow) => [
    allow.owner(),
    allow.groups(['ADMINS']),
  ]),

  // Applications submitted by NGOs and volunteers
  VerificationApplication: a.model({
    applicantName: a.string().required(),
    applicantEmail: a.email().required(),
    applicantPhone: a.string(),
    applicantType: a.enum([
      'VOLUNTEER',
      'NGO',
    ]),
    organizationName: a.string(),
    address: a.string(),
    identityDocumentUrl: a.string(),
    status: a.enum([
      'PENDING',
      'APPROVED',
      'REJECTED',
      'MORE_INFO_REQUIRED',
    ]),
    adminRemarks: a.string(),
  }).authorization((allow) => [
    allow.owner(),
    allow.groups(['ADMINS']),
  ]),

  // Donation inventory
  Donation: a.model({
    donorName: a.string().required(),
    itemType: a.enum([
      'BLANKET',
      'JACKET',
      'WINTER_KIT',
      'OTHER',
    ]),
    description: a.string(),
    quantity: a.integer().required(),
    availableQuantity: a.integer().required(),
    city: a.string().required(),
    area: a.string(),
    status: a.enum([
      'AVAILABLE',
      'PARTIALLY_CLAIMED',
      'FULLY_CLAIMED',
      'DELIVERED',
    ]),
  }).authorization((allow) => [
    allow.groups(['ADMINS']),
  ]),

  // Winter relief requirements
  BeneficiaryNeed: a.model({
    registeredBy: a.string().required(),
    beneficiaryCode: a.string().required(),
    beneficiaryCount: a.integer().required(),
    itemType: a.enum([
      'BLANKET',
      'JACKET',
      'WINTER_KIT',
      'OTHER',
    ]),
    requiredQuantity: a.integer().required(),
    availableQuantity: a.integer().required(),
    shortage: a.integer().required(),
    urgency: a.enum([
      'LOW',
      'MEDIUM',
      'HIGH',
      'CRITICAL',
    ]),
    city: a.string().required(),
    area: a.string(),
    status: a.enum([
      'PENDING',
      'MATCHED',
      'IN_PROGRESS',
      'FULFILLED',
    ]),
  }).authorization((allow) => [
    allow.groups(['ADMINS']),
  ]),

  // Donation claim and delivery tracking
  Delivery: a.model({
    donationId: a.id().required(),
    beneficiaryNeedId: a.id().required(),
    claimedBy: a.string().required(),
    quantity: a.integer().required(),
    status: a.enum([
      'CLAIMED',
      'PICKED_UP',
      'DELIVERED',
    ]),
    deliveryNotes: a.string(),
  }).authorization((allow) => [
    allow.groups(['ADMINS']),
  ]),

});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,

  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
